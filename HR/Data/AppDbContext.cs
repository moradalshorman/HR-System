using HR.Api.Models;
using Microsoft.EntityFrameworkCore;

namespace HR.Api.Data;

public class AppDbContext(DbContextOptions<AppDbContext> options) : DbContext(options)
{
    public DbSet<Department> Departments => Set<Department>();
    public DbSet<Employee> Employees => Set<Employee>();
    public DbSet<LeaveRequest> LeaveRequests => Set<LeaveRequest>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Employee>().Property(e => e.Salary).HasPrecision(10, 2);

        // خزّنهم ككلمة (Annual) مش كرقم (0)
        modelBuilder.Entity<LeaveRequest>().Property(l => l.Type).HasConversion<string>().HasMaxLength(20);
        modelBuilder.Entity<LeaveRequest>().Property(l => l.Status).HasConversion<string>().HasMaxLength(20);
    }
}