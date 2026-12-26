using HR.Api.Data;
using HR.Api.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace HR.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class DepartmentsController(AppDbContext db) : ControllerBase
{
    [HttpGet]                       // عرض
    public async Task<List<Department>> GetAll() => await db.Departments.ToListAsync();

    [HttpPost]                      // إضافة
    public async Task<Department> Add(Department department)
    {
        department.Id = 0;
        db.Departments.Add(department);
        await db.SaveChangesAsync();
        return department;
    }

    [HttpPut("{id}")]               // تعديل
    public async Task<IActionResult> Update(int id, Department input)
    {
        var department = await db.Departments.FindAsync(id);
        if (department is null) return NotFound();

        department.Name = input.Name;
        await db.SaveChangesAsync();
        return Ok(department);
    }

    [HttpDelete("{id}")]            // حذف
    public async Task<IActionResult> Delete(int id)
    {
        var department = await db.Departments.FindAsync(id);
        if (department is null) return NotFound();

        if (await db.Employees.AnyAsync(e => e.DepartmentId == id))
            return BadRequest("القسم فيه موظفين، ما بنقدر نحذفه");

        db.Departments.Remove(department);
        await db.SaveChangesAsync();
        return NoContent();
    }
}