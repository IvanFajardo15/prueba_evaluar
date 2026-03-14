# Prueba Evaluar – Prueba Técnica QA Automation

## Autor
**Iván Antonio Fajardo Castañeda**  
QA Automation Engineer

---

# 1. Contexto del Proyecto
Este repositorio contiene la solución a la **Prueba Técnica - QA Automation (nivel middle)**.  
El objetivo es garantizar la ejecución de dos flujos el primero registrando un usuario y el segundo respondiendo a la prueba "Teletrabajo".

---

# 2. Objetivos de Pruebas

## Objetivo General
Validar la funcionalidad, seguridad y experiencia de usuario de los flujos de **Registrar nuevo usuario** y **Responder cuestionario teletrabajo**, mediante pruebas manuales y automatizadas.

## Objetivos Específicos
- Validar el flujo de registro y login de usuarios.
- Validar un inicio de sesión directamente desde el registro.
- Detectar defectos funcionales y de interfaz.
- Automatizar escenarios críticos con Playwright.

---

# 3. Descripción de la automatización

## Repositorio remoto 

- Se utiliza visual studio code con el framework Playwright y typeScript como lenguaje, en el archivo playwright.config.ts se encuentra la configuración básica del proyecto donde se incluye navegador a usar, screenshots, video entre otras preferencias de ejecución.
- Se utiliza el patron de diseño page object model, por lo cual cada página del flujo se defina como una clase, la cual contiene cada locator definido y los métodos de interacción correspondientes.
- En la carpeta test se encuentra la subcarpeta pages donde se contiene el modelo de cada clase, y specs donde se definen los tests cases, se automatizan 2 tests basado en el requerimiento de la prueba.
- En dado caso que los test fallen, se almacenara el screenshot en la carpeta test-results
- Tener en cuenta que se hizo la automatización apuntando a una página cotrolada.
- Para el suministro de data, se usa la librería faker.

## Ejecutar pruebas

```bash
npx playwright test
```

## Ejecutar con navegador visible

```bash
npx playwright test --headed
```

## Generar reporte HTML

```bash
npx playwright show-report
```
---
# Contacto

 Email: [iafajardoc@gmail.com]
 GitHub: [https://github.com/IvanFajardo15]

---
