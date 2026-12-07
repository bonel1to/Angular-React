using HybridApp.Server.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace HybridApp.Server.Controllers;

[ApiController]
[Route("api/dashboard")]
public sealed class DashboardController : ControllerBase
{
    [Authorize]
    [HttpGet]
    public ActionResult<DashboardResponse> Get() => Ok(new DashboardResponse(
        User.Identity!.Name!,
        DateTimeOffset.UtcNow,
        [
            new DashboardItem("Единый API", "ASP.NET Core обслуживает оба интерфейса", "готов"),
            new DashboardItem("Общая сессия", "Cookie доступна React и Angular", "защищена"),
            new DashboardItem("Два клиента", "Можно переключаться без повторного входа", "синхронно"),
        ]));
}
