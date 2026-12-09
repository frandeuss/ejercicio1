from fpdf import FPDF
pdf=FPDF()
pdf.add_page()

pdf.set_font("Arial",style="BI",size=22)
pdf.cell(w=0,h=10,txt="soy un fatalista",ln=True,align="C")
pdf.ln(4)

pdf.set_font("Arial",style="I",size=17)
pdf.cell(w=0,h=10,txt="Tracklist",ln=True,align="C")
pdf.ln(7)

#1. Guardar las canciones en una sola lista

canciones = [
    "Down","Y si peleamos",
    "Untitled Song","Carnaval",
    "Nada","Bluyineo",
    "Herida de Gravedad","Joven Pomesa"
]

#2. configurar el lapiz pa txt normal(cuerpo)
pdf.set_font("Arial",size=12)

#3. Ciclo for usando enumerato(Star=1, para que
# el contador empiece desde el 1 y no el cero)

for numero, cancion in enumerate(canciones,start=1):
    #Armar el txt usando f-strins para inyectar variables
    texto_linea = f"{numero}.{cancion}"

    #Imprimir la linea en el pdf
    pdf.cell(w=0,h=6,txt=texto_linea,ln=True)

pdf.output("prueban2,optimizado.pdf")