from fpdf import FPDF
pdf=FPDF()
pdf.add_page()
pdf.set_font("Arial",size=12)

pdf.text(x=10,y=10,txt="cambio de como escribir  asdasda")
pdf.ln(3)

pdf.set_font("Arial",style="BI",size=22)
pdf.cell(w=0,h=10,txt="soy un fatalista",ln=True ,align="C")
pdf.ln(5)

pdf.set_font("Arial",style="I",size=15)
pdf.cell(w=0,h=10,txt="Tracklist:",ln=True,align="C")
pdf.ln(2)

pdf.set_font("Arial",size=12)
pdf.cell(w=0,h=6,txt="1. Down",ln=True)
pdf.cell(w=0,h=6,txt="2. Y si peleamos ft Kali Uchis",ln=True)
pdf.cell(w=0,h=6,txt="3. Untitled Song",ln=True)
pdf.cell(w=0,h=6,txt="4. Carnaval",ln=True)
pdf.cell(w=0,h=6,txt="5. Nada",ln=True)
pdf.cell(w=0,h=6,txt="6. Bluyineo ft J Balvin",ln=True)
pdf.cell(w=0,h=6,txt="7. Herida de Gravedad ft Saramalacaara",ln=True)
pdf.cell(w=0,h=6,txt="8. Joven promesa ft Heartgaze",ln=True)

pdf.output("prueban2.pdf")
