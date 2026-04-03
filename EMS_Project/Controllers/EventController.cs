using Application.EMS;
using Domain.EMS;
using EMS_Project.ViewModels;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using System;

namespace EMS_Project.Controllers
{
    public class EventController : Controller
    {
        private readonly IEventRepository _repository;

        public EventController(IEventRepository repository)
        {
            _repository = repository;
        }

        public ViewResult Create()
        {
            return View();
        }

        [HttpPost]
        public JsonResult Save([FromBody] EventVM vm)
        {
            try
            {
                Event e = new Event
                {
                    EventName = vm.EventName,
                    Description = vm.Description,
                    StartDate = vm.StartDate,
                    EndDate = vm.EndDate,
                    Organizer = vm.Organizer,
                    Tickets = vm.Tickets?.Select(x => new Ticket
                    {
                        TicketNo = x.TicketNo,
                        Price = x.Price
                    }).ToList() ?? new List<Ticket>()
                };

                _repository.Add(e);
                _repository.Save();

                return Json(new { success = true });
            }
            catch (Exception ex)
            {
                return Json(new { success = false, message = ex.InnerException?.Message ?? ex.Message });
            }
        }

    }
}
