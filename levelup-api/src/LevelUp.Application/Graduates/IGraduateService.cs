using LevelUp.Domain.Entities;
namespace LevelUp.Application.Graduates;

/// <summary>
/// Use cases for managing graduates. Controllers call this service; this service calls the repository.
/// </summary>
public interface IGraduateService
{
    List<Graduate> GetAllGraduates();

    Graduate? GetGraduateById(Guid id);

    Graduate AddGraduate(Graduate graduate);

    bool UpdateGraduate(Graduate graduate);

    bool DeleteGraduate(Guid id);
}
