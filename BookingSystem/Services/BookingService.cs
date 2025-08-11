using BookingSystem.Models;

namespace BookingSystem.Services;

public class BookingService : IBookingService
{
    private readonly List<BookingModel> _bookings = new();

    public BookingModel AddBooking(BookingModel booking)
    {
        if (booking.Id == Guid.Empty)
            booking.Id = Guid.NewGuid();

        _bookings.Add(booking);
        return booking;
    }

    public bool EditBooking(Guid id, BookingModel updatedBooking)
    {
        var existing = _bookings.FirstOrDefault(b => b.Id == id);
        if (existing == null) 
            return false;

        existing.CustomerName = updatedBooking.CustomerName;
        existing.BookingType = updatedBooking.BookingType;
        existing.StartDate = updatedBooking.StartDate;
        existing.EndDate = updatedBooking.EndDate;
        return true;
    }

    public bool DeleteBooking(Guid id)
    {
        var booking = _bookings.FirstOrDefault(b => b.Id == id);
        if (booking == null) 
            return false;
        _bookings.Remove(booking);
        return true;
    }

    public IEnumerable<BookingModel> GetAllBookings() => _bookings;
    public BookingModel? GetById(Guid id) => _bookings.FirstOrDefault(b => b.Id == id);
}
