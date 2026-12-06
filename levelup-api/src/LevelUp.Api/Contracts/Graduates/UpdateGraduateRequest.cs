using System.ComponentModel.DataAnnotations;

namespace LevelUp.Api.Contracts.Graduates;

/// <summary>Request body for updating a graduate.</summary>
public sealed record UpdateGraduateRequest
{
    [Required]
    public required UpdateGraduateDto Graduate { get; init; }
}

/// <summary>Updated graduate details provided inside an update request.</summary>
public sealed record UpdateGraduateDto
{
    [Required]
    public required string FirstName { get; init; }

    [Required]
    public required string LastName { get; init; }

    [Required, EmailAddress]
    public required string EmailAddress { get; init; }

    [Required]
    public required string PhoneNumber { get; init; }

    public required DateOnly DateOfBirth { get; init; }
}
