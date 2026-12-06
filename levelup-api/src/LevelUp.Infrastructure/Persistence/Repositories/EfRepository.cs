using LevelUp.Application.Common.Interfaces;
using LevelUp.Domain.Common;
using Microsoft.EntityFrameworkCore;

namespace LevelUp.Infrastructure.Persistence.Repositories;

/// <summary>
/// <see cref="IRepository{T}"/> backed by EF Core. Used for both the In-Memory and SQL Server providers.
/// </summary>
public class EfRepository<T>(LevelUpDbContext context) : IRepository<T> where T : class, IEntity
{
    private readonly LevelUpDbContext _context = context;
    private readonly DbSet<T> _set = context.Set<T>();

    public List<T> GetAll()
    {
        return _set.AsNoTracking().ToList();
    }

    public T? GetById(Guid id)
    {
        return _set.Find(id);
    }

    public T Add(T entity)
    {
        ArgumentNullException.ThrowIfNull(entity);

        _set.Add(entity);
        _context.SaveChanges();
        return entity;
    }

    public bool Update(T entity)
    {
        ArgumentNullException.ThrowIfNull(entity);

        _set.Update(entity);
        return _context.SaveChanges() > 0;
    }

    public bool Delete(Guid id)
    {
        var entity = _set.Find(id);
        if (entity is null)
        {
            return false;
        }

        _set.Remove(entity);
        return _context.SaveChanges() > 0;
    }
}
