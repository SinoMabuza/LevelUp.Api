using LevelUp.Application.Graduates;
using LevelUp.Api.Contracts.Graduates;
using Microsoft.AspNetCore.Mvc;
using LevelUp.Domain.Entities;

namespace LevelUp.Api.Controllers;

[Route("api/[controller]")]
[ApiController]
public class GraduatesController(IGraduateService graduateService) : ControllerBase
{
    private readonly IGraduateService _graduateService = graduateService;

    // GET: api/Graduates
    [HttpGet]
    public ActionResult<List<Graduate>> GetAllGraduates()
    {
        var graduates = _graduateService.GetAllGraduates();
        return Ok(graduates);
    }

    // GET: api/Graduates/{id}
    [HttpGet("{id}")]
    public ActionResult<Graduate> GetGraduateById(Guid id)
    {
        var graduate = _graduateService.GetGraduateById(id);
        if (graduate == null)
        {
            return NotFound();
        }
        return Ok(graduate);
    }

    // POST: api/Graduates
    [HttpPost]
    public ActionResult<Graduate> AddGraduate(Graduate graduate)
    {
        var createdGraduate = _graduateService.AddGraduate(graduate);
        return CreatedAtAction(
            nameof(GetGraduateById),
            new { id = createdGraduate.GraduateId },
            createdGraduate);
    }

    // PUT: api/Graduates/{id}
    [HttpPut("{id}")]
    public IActionResult UpdateGraduate(Guid id, [FromBody] UpdateGraduateRequest request)
    {
        var graduate = new Graduate
        {
            GraduateId = id,
            FirstName = request.Graduate.FirstName,
            LastName = request.Graduate.LastName,
            EmailAddress = request.Graduate.EmailAddress,
            PhoneNumber = request.Graduate.PhoneNumber,
            DateOfBirth = request.Graduate.DateOfBirth
        };

        var updated = _graduateService.UpdateGraduate(graduate);
        if (!updated)
        {
            return NotFound();
        }

        return NoContent();
    }

    // DELETE: api/Graduates/{id}
    [HttpDelete("{id}")]
    public IActionResult DeleteGraduate(Guid id)
    {
        var deleted = _graduateService.DeleteGraduate(id);
        if (!deleted)
        {
            return NotFound();
        }

        return NoContent();
    }
}
