using System.ComponentModel.DataAnnotations;
using LevelUp.Domain.Common;


namespace LevelUp.Domain.Entities;

/// <summary>
/// A Level Up graduate.
/// </summary>
public class Graduate : IEntity
{
    public Guid GraduateId { get; set; }

    Guid IEntity.Id => GraduateId;

    public string FirstName { get; set; } = null!;
    public string LastName { get; set; } = null!;

    [Required, EmailAddress]
    public string EmailAddress { get; set; } = null!;

    public string PhoneNumber { get; set; } = null!;

    public DateOnly DateOfBirth { get; set; }
    public int Age => CalculateAge(DateOnly.FromDateTime(DateTime.UtcNow));

    public DateTimeOffset DateCreated { get; set; } = DateTimeOffset.UtcNow;
    public DateTimeOffset? DateEdited { get; set; }

    public bool IsDeleted { get; set; }

    private int CalculateAge(DateOnly asOfDate)
    {
        var age = asOfDate.Year - DateOfBirth.Year;
        if (DateOfBirth > asOfDate.AddYears(-age))
        {
            age--;
        }

        return age;
    }
}
