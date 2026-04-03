using Application.EMS;
using Domain.EMS;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Infrastructure.EMS
{
    public class EventRepository: IEventRepository
    {
        private readonly AppDbContext _context;

        public EventRepository(AppDbContext context)
        {
            _context = context;
        }

        public void Add(Event entity)
        {
            _context.Events.Add(entity);
        }

        public void Save()
        {
            _context.SaveChanges();
        }
    }
}
