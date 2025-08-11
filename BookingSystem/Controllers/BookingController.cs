using BookingSystem.Models;
using BookingSystem.Services;
using Microsoft.AspNetCore.Mvc;

namespace BookingSystem.Controllers;

[ApiController]
[Route("api/[controller]")]
public class BookingsController : ControllerBase
{
    private readonly IBookingService _service;
    public BookingsController(IBookingService service) => _service = service;

    [HttpGet]
    public ActionResult<IEnumerable<BookingModel>> GetAll() => Ok(_service.GetAllBookings());

    [HttpGet("{id}")]
    public ActionResult<BookingModel> GetById(Guid id)
    {
        var booking = _service.GetById(id);
        if (booking == null) return NotFound();
        return Ok(booking);
    }

    [HttpPost]
    public ActionResult<BookingModel> Create([FromBody] BookingModel booking)
    {
        var created = _service.AddBooking(booking);
        return CreatedAtAction(nameof(GetById), new { id = created.Id }, created);
    }

    [HttpPut("{id}")]
    public IActionResult Update(Guid id, [FromBody] BookingModel booking)
    {
        var ok = _service.EditBooking(id, booking);
        if (!ok) return NotFound();
        return NoContent();
    }

    [HttpDelete("{id}")]
    public IActionResult Delete(Guid id)
    {
        var ok = _service.DeleteBooking(id);
        if (!ok) return NotFound();
        return NoContent();
    }
}
