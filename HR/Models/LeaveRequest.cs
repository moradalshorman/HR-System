using System.Text.Json.Serialization;

namespace HR.Api.Models;

[JsonConverter(typeof(JsonStringEnumConverter))]
public enum LeaveType { Annual, Sick, Unpaid }           // سنوية، مرضية، بدون راتب

[JsonConverter(typeof(JsonStringEnumConverter))]
public enum LeaveStatus { Pending, Approved, Rejected }  // قيد الانتظار، موافق، مرفوض

public class LeaveRequest
{
    public int Id { get; set; }

    public int EmployeeId { get; set; }        // رقم الموظف
    public Employee? Employee { get; set; }    // الموظف نفسه

    public LeaveType Type { get; set; }
    public DateOnly StartDate { get; set; }
    public DateOnly EndDate { get; set; }
    public string? Reason { get; set; }        // السبب (اختياري)

    public LeaveStatus Status { get; set; } = LeaveStatus.Pending;
}