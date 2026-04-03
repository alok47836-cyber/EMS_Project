using Domain.EMS;

namespace EMS_Project.ViewModels
{
    public class EventVM
    {
        public string EventName { get; set; }
        public string Description { get; set; }

        public DateTime StartDate { get; set; }
        public DateTime EndDate { get; set; }

        public string Organizer { get; set; }

        public List<Ticket> Tickets { get; set; }
    }
}
