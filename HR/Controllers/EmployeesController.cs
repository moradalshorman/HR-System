using HR.Api.Data;
using HR.Api.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace HR.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class EmployeesController(AppDbContext db) : ControllerBase
{
    [HttpGet]
    public async Task<List<Employee>> GetAll() =>
        await db.Employees.Include(e => e.Department).ToListAsync();

    [HttpPost]
    public async Task<IActionResult> Add(Employee employee)
    {
        if (!await db.Departments.AnyAsync(d => d.Id == employee.DepartmentId))
            return BadRequest("القسم غير موجود");

        employee.Id = 0;
        employee.Department = null; // بنربط بالرقم بس
        db.Employees.Add(employee);
        await db.SaveChangesAsync();
        return Ok(employee);
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> Update(int id, Employee input)
    {
        var employee = await db.Employees.FindAsync(id);
        if (employee is null) return NotFound();

        if (!await db.Departments.AnyAsync(d => d.Id == input.DepartmentId))
            return BadRequest("القسم غير موجود");

        employee.FullName = input.FullName;
        employee.Email = input.Email;
        employee.Salary = input.Salary;
        employee.HireDate = input.HireDate;
        employee.DepartmentId = input.DepartmentId;

        await db.SaveChangesAsync();
        return Ok(employee);
    }
    
    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        var employee = await db.Employees.FindAsync(id);
        if (employee is null) return NotFound();
        if (await db.LeaveRequests.AnyAsync(l => l.EmployeeId == id))
            return BadRequest("الموظف إله طلبات إجازة، ما بنقدر نحذفه");
        db.Employees.Remove(employee);
        await db.SaveChangesAsync();
        return NoContent();
    }
}