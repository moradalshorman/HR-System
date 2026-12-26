using HR.Api.Data;
using HR.Api.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace HR.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class LeaveRequestsController(AppDbContext db) : ControllerBase
{
    [HttpGet]                       // عرض، الأحدث أول
    public async Task<List<LeaveRequest>> GetAll() =>
        await db.LeaveRequests
            .Include(l => l.Employee)
            .OrderByDescending(l => l.Id)
            .ToListAsync();

    [HttpPost]                      // تقديم طلب
    public async Task<IActionResult> Add(LeaveRequest leave)
    {
        if (!await db.Employees.AnyAsync(e => e.Id == leave.EmployeeId))
            return BadRequest("الموظف غير موجود");

        if (leave.EndDate < leave.StartDate)
            return BadRequest("تاريخ النهاية قبل تاريخ البداية");

        // في طلب ثاني لنفس الموظف بنفس الأيام؟ (المرفوض ما بينحسب)
        var overlaps = await db.LeaveRequests.AnyAsync(l =>
            l.EmployeeId == leave.EmployeeId &&
            l.Status != LeaveStatus.Rejected &&
            l.StartDate <= leave.EndDate &&
            l.EndDate >= leave.StartDate);

        if (overlaps)
            return BadRequest("في طلب إجازة ثاني بنفس الأيام");

        leave.Id = 0;
        leave.Employee = null;                 // بنربط بالرقم بس
        leave.Status = LeaveStatus.Pending;    // ما حدا بيوافق لنفسه
        db.LeaveRequests.Add(leave);
        await db.SaveChangesAsync();
        return Ok(leave);
    }

    [HttpPut("{id}/approve")]       // موافقة
    public Task<IActionResult> Approve(int id) => Decide(id, LeaveStatus.Approved);

    [HttpPut("{id}/reject")]        // رفض
    public Task<IActionResult> Reject(int id) => Decide(id, LeaveStatus.Rejected);

    private async Task<IActionResult> Decide(int id, LeaveStatus status)
    {
        var leave = await db.LeaveRequests.FindAsync(id);
        if (leave is null) return NotFound();

        if (leave.Status != LeaveStatus.Pending)
            return BadRequest("الطلب انحسم من قبل");

        leave.Status = status;
        await db.SaveChangesAsync();
        return Ok(leave);
    }
}