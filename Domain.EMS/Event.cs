using System;
using System.Collections.Generic;
using System.Linq;
using System.Net.Sockets;
using System.Text;
using System.Threading.Tasks;

namespace Domain.EMS
{
    public class Event
    {

        public int Id { get; set; }

        public string? EventName { get; set; }
        public string? Description { get; set; }

        public DateTime StartDate { get; set; }
        public DateTime EndDate { get; set; }

        public string? Organizer { get; set; }

        public ICollection<Ticket>? Tickets { get; set; }

    }
}
