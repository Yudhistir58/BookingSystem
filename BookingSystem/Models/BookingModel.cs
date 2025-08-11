using System.Text.Json.Serialization;

namespace BookingSystem.Models;

public class BookingModel
{
    public Guid Id { get; set; } = Guid.NewGuid();

    [JsonPropertyName("customerName")]
    public required string CustomerName { get; set; }

    [JsonPropertyName("bookingType")]
    public required string BookingType { get; set; }

    [JsonPropertyName("startDate")]
    public DateTime StartDate { get; set; }

    [JsonPropertyName("endDate")]
    public DateTime EndDate { get; set; }
}
