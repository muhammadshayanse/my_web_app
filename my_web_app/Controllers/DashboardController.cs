using Microsoft.AspNetCore.Mvc;

namespace my_web_app.Controllers
{
    public class DashboardController : Controller
    {
        public IActionResult Index()
        {
            return View();
        }
        public IActionResult Products()
        {
            return View();
        }
    }
}
