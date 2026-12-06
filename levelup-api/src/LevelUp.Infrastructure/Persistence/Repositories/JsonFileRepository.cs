using System.Collections.Concurrent;
using System.Text.Json;
using LevelUp.Application.Common.Interfaces;
using LevelUp.Domain.Common;
using LevelUp.Infrastructure.Options;
using Microsoft.Extensions.Options;

namespace LevelUp.Infrastructure.Persistence.Repositories;

/// <summary>
/// <see cref="IRepository{T}"/> that stores every <typeparamref name="T"/> in a JSON file at
/// <c>{JsonDataDirectory}/{TypeName}s.json</c> (for example <c>App_Data/Graduates.json</c>).
/// </summary>
public class JsonFileRepository<T> : IRepository<T> where T : class, IEntity
{
    private static readonly ConcurrentDictionary<string, object> FileLocks = new(StringComparer.OrdinalIgnoreCase);
    private static readonly JsonSerializerOptions SerializerOptions = new(JsonSerializerDefaults.Web);

    private readonly string _filePath;
    private readonly object _fileLock;

    public JsonFileRepository(IOptions<DatabaseOptions> options)
    {
        var directory = Path.GetFullPath(options.Value.JsonDataDirectory);
        _filePath = Path.Combine(directory, $"{typeof(T).Name}s.json");
        _fileLock = FileLocks.GetOrAdd(_filePath, static _ => new object());
    }

    public List<T> GetAll()
    {
        lock (_fileLock)
        {
            return ReadAll();
        }
    }

    public T? GetById(Guid id)
    {
        lock (_fileLock)
        {
            return ReadAll().FirstOrDefault(entity => entity.Id == id);
        }
    }

    public T Add(T entity)
    {
        ArgumentNullException.ThrowIfNull(entity);

        lock (_fileLock)
        {
            var entities = ReadAll();
            if (entities.Any(existing => existing.Id == entity.Id))
            {
                throw new InvalidOperationException($"An entity with ID '{entity.Id}' already exists.");
            }

            entities.Add(entity);
            WriteAll(entities);
            return entity;
        }
    }

    public bool Update(T entity)
    {
        ArgumentNullException.ThrowIfNull(entity);

        lock (_fileLock)
        {
            var entities = ReadAll();
            var index = entities.FindIndex(existing => existing.Id == entity.Id);
            if (index < 0)
            {
                return false;
            }

            entities[index] = entity;
            WriteAll(entities);
            return true;
        }
    }

    public bool Delete(Guid id)
    {
        lock (_fileLock)
        {
            var entities = ReadAll();
            var index = entities.FindIndex(entity => entity.Id == id);
            if (index < 0)
            {
                return false;
            }

            entities.RemoveAt(index);
            WriteAll(entities);
            return true;
        }
    }

    private List<T> ReadAll()
    {
        if (!File.Exists(_filePath))
        {
            return [];
        }

        var json = File.ReadAllText(_filePath);
        return JsonSerializer.Deserialize<List<T>>(json, SerializerOptions)
            ?? throw new JsonException($"The data file '{_filePath}' contains a null collection.");
    }

    private void WriteAll(List<T> entities)
    {
        var directory = Path.GetDirectoryName(_filePath)
            ?? throw new InvalidOperationException($"Could not determine the directory for '{_filePath}'.");
        Directory.CreateDirectory(directory);

        var temporaryPath = $"{_filePath}.{Guid.NewGuid():N}.tmp";
        try
        {
            File.WriteAllText(temporaryPath, JsonSerializer.Serialize(entities, SerializerOptions));
            File.Move(temporaryPath, _filePath, true);
        }
        finally
        {
            if (File.Exists(temporaryPath))
            {
                File.Delete(temporaryPath);
            }
        }
    }
}
