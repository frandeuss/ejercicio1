from fpdf import FPDF
proyecto = input("Ingresa el nombre del proyecto: ")
horas_estimadas = input("Escriba las horas estimadas para el proyeto: ")
valor_hora = input("Cual es el valor de la hora trabajada: ")
plazo_estimado = input("Escriba cuanto tiempo estima que va a tomar este proyecto: ")

valor_total = int(horas_estimadas)*int(valor_hora)


pdf =FPDF()
pdf.add_page()
pdf.set_font("Arial")

pdf.image("template.png",x=0,y=0)

pdf.text(115, 145, proyecto)
pdf.text(115, 160, horas_estimadas)
pdf.text(115, 175, valor_hora)
pdf.text(115, 190, plazo_estimado)
pdf.text(115, 205, str(valor_total))

pdf.output("Presupuesto.pdf")

print("¡Presupuesto generado exitosamente!")


