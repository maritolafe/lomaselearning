<?php

declare(strict_types=1);

require_once __DIR__ . '/config.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    exit('Método no permitido');
}

function texto(string $campo, int $maximo): string
{
    $valor = trim((string) ($_POST[$campo] ?? ''));
    return mb_substr($valor, 0, $maximo);
}

$tipo = texto('tipo', 20);
$origen = texto('origen', 20);
$curso = texto('curso', 150);
$nombre = texto('nombre', 100);
$email = trim((string) ($_POST['email'] ?? ''));
$mensaje = texto('mensaje', 1000);

$errores = [];

if (!in_array($tipo, ['consulta', 'inscripcion'], true)) {
    $errores[] = 'Tipo de solicitud inválido.';
}
if (!in_array($origen, ['index.html', 'index2.html'], true)) {
    $origen = 'index.html';
}
if ($curso === '') {
    $errores[] = 'Debe seleccionar un curso.';
}
if ($nombre === '') {
    $errores[] = 'El nombre es obligatorio.';
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL) || mb_strlen($email) > 150) {
    $errores[] = 'El email no es válido.';
}
if ($mensaje === '') {
    $errores[] = 'El mensaje es obligatorio.';
}

if ($errores !== []) {
    http_response_code(422);
    exit(implode(' ', $errores));
}

try {
    $statement = db()->prepare(
        'INSERT INTO solicitudes (tipo, curso, nombre, email, mensaje)
         VALUES (:tipo, :curso, :nombre, :email, :mensaje)'
    );
    $statement->execute([
        ':tipo' => $tipo,
        ':curso' => $curso,
        ':nombre' => $nombre,
        ':email' => $email,
        ':mensaje' => $mensaje,
    ]);
} catch (PDOException $exception) {
    error_log($exception->getMessage());
    http_response_code(500);
    exit('No se pudo guardar la solicitud. Intenta nuevamente.');
}

if ($origen === 'index2.html') {
    header('Location: ../index2.html?enviado=1#inscripcion', true, 303);
} else {
    header('Location: ../index.html?enviado=1#seccion4', true, 303);
}
exit;
