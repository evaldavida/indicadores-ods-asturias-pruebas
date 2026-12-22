# Pasa los resultados del cálculo del progreso ODS a los cuatro CSV que lee la
# pestaña "Progreso" de la web (carpeta data/progreso de este proyecto).
#
# Uso: 1) ejecutar antes calcular_progreso_ODS.R
#      2) revisar las tres rutas de abajo y ejecutar este script
#      3) subir a GitHub los CSV de data/progreso
#
# No calcula nada: solo cambia el formato y agrupa las categorías como Eustat.
# Requiere el paquete readxl (el mismo que usa calcular_progreso_ODS.R).

args <- commandArgs(trailingOnly = TRUE)
carpeta_calculo <- if (length(args) >= 1) args[1] else "C:/IA/Cumplimiento_ODS/procedimiento_progreso_ODS"
carpeta_web     <- if (length(args) >= 2) args[2] else "data/progreso"
configuracion   <- file.path(carpeta_calculo, "configuracion_progreso_ODS.xlsx")

# Los CSV están en UTF-8 y se leen y escriben así, sea cual sea la configuración del equipo.
leer <- function(nombre) {
  d <- read.csv2(file.path(carpeta_calculo, "resultados", paste0("resultados_", nombre, ".csv")),
                 colClasses = "character", na.strings = "NA", encoding = "UTF-8", check.names = FALSE)
  names(d)[1] <- gsub("[^a-z_]", "", names(d)[1], useBytes = TRUE)  # quita la marca BOM
  d
}
num <- function(x) round(as.numeric(sub(",", ".", x, fixed = TRUE)), 4)

# Eustat presenta juntas las categorías "sin meta" y "con meta".
grupos <- c(
  significativo = "significativo", meta_alcanzada = "significativo",
  moderado = "moderado", progreso_moderado_meta = "moderado",
  estancamiento = "estancamiento",
  retroceso_moderado = "retroceso_moderado", progreso_insuficiente = "retroceso_moderado",
  retroceso_significativo = "retroceso_significativo", retroceso_meta = "retroceso_significativo",
  no_evaluable = "no_evaluable", sin_datos = "sin_datos", no_aplicable = "no_aplicable"
)
agrupar <- function(x) {
  raras <- setdiff(unique(x), names(grupos))
  if (length(raras) > 0) stop("Categorías desconocidas: ", paste(raras, collapse = ", "))
  unname(grupos[x])
}
guardar <- function(d, nombre) {
  celda <- function(x) {
    x <- enc2utf8(as.character(x))
    ifelse(is.na(x), "", paste0('"', gsub('"', '""', x, fixed = TRUE), '"'))
  }
  lineas <- c(paste(celda(names(d)), collapse = ","), do.call(paste, c(lapply(d, celda), sep = ",")))
  con <- file(file.path(carpeta_web, paste0(nombre, ".csv")), open = "wb")
  on.exit(close(con))
  writeLines(lineas, con, sep = "\n", useBytes = TRUE)
}

dir.create(carpeta_web, recursive = TRUE, showWarnings = FALSE)
nombres <- as.data.frame(readxl::read_excel(configuracion, sheet = "subindicadores", col_types = "text"))

o <- leer("objetivos")
guardar(data.frame(ods = o$ods, puntuacion = num(o$puntuacion), grupo = agrupar(o$categoria),
                   metas_evaluadas = o$metas_evaluadas, metas_totales = o$metas_totales), "objetivos")

m <- leer("metas")
guardar(data.frame(meta = m$meta, ods = m$ods, puntuacion = num(m$puntuacion),
                   grupo = agrupar(m$categoria)), "metas")

i <- leer("indicadores")
guardar(data.frame(indicador = i$indicador, meta = i$meta, ods = sub("\\..*$", "", i$meta),
                   puntuacion = num(i$puntuacion), grupo = agrupar(i$categoria)), "indicadores")

s <- leer("subindicadores")
s <- s[s$categoria != "excluido", ]
guardar(data.frame(codigo = s$codigo, indicador = s$indicador,
                   nombre = nombres$nombre[match(s$codigo, nombres$codigo)],
                   anio_base = s$anio_base, anio_ultimo = s$anio_ultimo,
                   grupo = agrupar(s$categoria)), "subindicadores")

cat("Exportados", nrow(o), "objetivos,", nrow(m), "metas,", nrow(i), "indicadores y",
    nrow(s), "subindicadores a", carpeta_web, "\n")
