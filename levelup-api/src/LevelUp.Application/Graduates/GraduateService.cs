using LevelUp.Application.Common.Interfaces;
using LevelUp.Domain.Entities;

namespace LevelUp.Application.Graduates;

public class GraduateService : IGraduateService
{
    private readonly IRepository<Graduate> _graduates;

    public GraduateService(IRepository<Graduate> graduates)
    {
        _graduates = graduates;
    }

    public List<Graduate> GetAllGraduates()
    {
        return _graduates.GetAll()
            .Where(graduate => !graduate.IsDeleted)
            .ToList();
    }

    public Graduate? GetGraduateById(Guid id)
    {
        var graduate = _graduates.GetById(id);
        return graduate is { IsDeleted: false } ? graduate : null;
    }

    public Graduate AddGraduate(Graduate graduate)
    {
        var newGraduate = new Graduate
        {
            GraduateId = Guid.NewGuid(),
            FirstName = graduate.FirstName,
            LastName = graduate.LastName,
            EmailAddress = graduate.EmailAddress,
            PhoneNumber = graduate.PhoneNumber,
            DateOfBirth = graduate.DateOfBirth,
            DateCreated = DateTimeOffset.UtcNow
        };

        return _graduates.Add(newGraduate);
    }

    public bool UpdateGraduate(Graduate graduate)
    {
        var existingGraduate = _graduates.GetById(graduate.GraduateId);
        if (existingGraduate == null || existingGraduate.IsDeleted)
        {
            return false;
        }

        existingGraduate.FirstName = graduate.FirstName;
        existingGraduate.LastName = graduate.LastName;
        existingGraduate.EmailAddress = graduate.EmailAddress;
        existingGraduate.PhoneNumber = graduate.PhoneNumber;
        existingGraduate.DateOfBirth = graduate.DateOfBirth;
        existingGraduate.DateEdited = DateTimeOffset.UtcNow;

        return _graduates.Update(existingGraduate);
    }

    public bool DeleteGraduate(Guid id)
    {
        var existingGraduate = _graduates.GetById(id);
        if (existingGraduate == null || existingGraduate.IsDeleted)
        {
            return false;
        }

        existingGraduate.IsDeleted = true;
        existingGraduate.DateEdited = DateTimeOffset.UtcNow;

        return _graduates.Update(existingGraduate);
    }


}
