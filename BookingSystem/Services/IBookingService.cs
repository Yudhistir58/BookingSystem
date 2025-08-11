using BookingSystem.Models;

namespace BookingSystem.Services;

public interface IBookingService
{
    BookingModel AddBooking(BookingModel booking);
    bool EditBooking(Guid id, BookingModel updatedBooking);
    bool DeleteBooking(Guid id);
    IEnumerable<BookingModel> GetAllBookings();
    BookingModel? GetById(Guid id);
}
