using Domain.EMS;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Application.EMS
{
    public interface IEventRepository
    {
        void Add(Event entity);
        void Save();
    }
}
