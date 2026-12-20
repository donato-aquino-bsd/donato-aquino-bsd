var builder = WebApplication.CreateBuilder(args);
builder.WebHost.ConfigureKestrel(options => options.Limits.MaxRequestBodySize = 4096);
var app = builder.Build();
DemoOrder[] orders = [
    new(1001,"Estudio Norte","Completado",12400,"Norte"),
    new(1002,"Proyecto Sur","En proceso",8600,"Sur"),
    new(1003,"Taller Centro","Pendiente",5400,"Centro"),
    new(1004,"Estudio Costa","Completado",15200,"Sur"),
    new(1005,"Proyecto Uno","En proceso",9200,"Norte"),
    new(1006,"Taller Nuevo","Completado",7800,"Centro")
];
app.MapGet("/api/health", () => Results.Ok(new { status="ready", demo=true, externalProviders=false, persistentDatabase=false }));
// Aplica filtros y un límite antes de serializar; los registros son fixtures ficticios y no se escriben en SQL.
app.MapGet("/api/demo/orders", (string? status, string? search, int? limit) => {
    if (status is not null && !new[]{"Completado","En proceso","Pendiente"}.Contains(status))
        return Results.BadRequest(new {error="Estado no válido."});
    if (search?.Length>100 || limit is <1 or >50) return Results.BadRequest(new {error="Filtros fuera del límite de demostración."});
    var filtered=orders.Where(o => (status is null || o.Status==status) && (search is null || o.Client.Contains(search,StringComparison.OrdinalIgnoreCase))).ToArray();
    return Results.Ok(new {total=filtered.Length, items=filtered.Take(limit??50)});
});
// Demuestra recuperación de conocimiento con fuente sin llamar a modelos ni confundir el fallback con IA generativa.
app.MapPost("/api/demo/assistant", (DemoQuestion request) => {
    var question=request.Question?.Trim();
    if(string.IsNullOrEmpty(question)||question.Length>500) return Results.BadRequest(new{error="Escribe una consulta de 1 a 500 caracteres."});
    var text=question.ToLowerInvariant();
    var response = text.Contains("dato")||text.Contains("cliente")||text.Contains("privad")
        ? ("Esta demostración utiliza datos ficticios. No se han incluido bases, conversaciones ni información de clientes.","Demostración / privacidad")
        : text.Contains("proceso")||text.Contains("funciona")||text.Contains("etapa")
        ? ("El proceso parte de aclarar el requerimiento, preparar un ejemplo verificable, implementar y comprobar el resultado. Las dudas sin evidencia se dejan para revisión humana.","Demostración / proceso")
        : text.Contains("incluye")||text.Contains("alcance")||text.Contains("modelo")||text.Contains("ia")
        ? ("La demo incluye Angular, una API .NET y un flujo de conocimiento con fuentes. Este flujo local no utiliza un modelo generativo ni servicios externos de pago.","Demostración / alcance")
        : ("No tengo una respuesta confirmada en esta base de demostración. Conviene aclarar la consulta y revisarla con una persona antes de afirmar una solución.","Demostración / revisión humana");
    return Results.Ok(new {answer=response.Item1,source=response.Item2,mode="knowledge-demo-no-model"});
});
app.Run();
record DemoOrder(int Id,string Client,string Status,decimal Amount,string Region);
record DemoQuestion(string? Question);
