namespace HR.Api.Models;

public class Employee
{
    public int Id { get; set; }
    public string FullName { get; set; } = "";
    public string Email { get; set; } = "";
    public decimal Salary { get; set; }
    public DateOnly HireDate { get; set; }

    public int DepartmentId { get; set; }        // رقم القسم
    public Department? Department { get; set; }  // القسم نفسه
}