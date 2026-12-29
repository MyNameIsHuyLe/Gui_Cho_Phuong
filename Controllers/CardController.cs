
using Microsoft.AspNetCore.Mvc;

namespace WebApplication1.Controllers
{
    public class CardController : Controller
    {
        public IActionResult Index()
        {
            ViewBag.IsSpecial = false;
            return View();
        }

        public IActionResult Phuong()
        {
            ViewBag.IsSpecial = true;
            return View("Index");
        }
    }
}
