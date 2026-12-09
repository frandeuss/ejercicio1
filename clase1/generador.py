from fpdf import FPDF

# 1. Instanciar el objeto PDF
pdf=FPDF()

# 2.Agregar una pagina en blanco
pdf.add_page()

# 3. Configurar tipografia y el tamaño -> Obligatorio antes de escribir
pdf.set_font("Arial",size=15)

# 4. Instertar testo especificacion cordenadas (X , Y) en milimetros(mm)
pdf.text(x=40, y=50, txt="Mi primer pdf generado en python!")
pdf.text(x=40, y=60, txt= "Automatizar documento paso a paso")

#5. Compilar y guardar el documento final
pdf.output("mi_primer_reporte.pdf")