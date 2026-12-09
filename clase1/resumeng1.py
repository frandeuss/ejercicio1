#1. Sintaxis y Variables(na de ; sin declarar int, etc)

edad = 20
ramo = "EDO"
aprobado = True

#2. Listas->Nuevos Arrays dinamicos
certamenes = [4.5, 5.0, "Pendiente"]
certamenes.append(6.0)# asi se agrega un nuevo elemento al final

#3. Diccionarios:
#Guardar informacion en pares de "llave" y "valor"
#Se usa mucho en analizar datos y conectar automatizaciones

#Se definen con llaves:
estudiante = {
    "nombre": "Cangri",
    "universidad":"U del joseo"
    "semenstre": 67
    }
#Para sacar un dato, simplemente llamas a la llave:
print(estudiante["universidad"])# eso imprime U del joseo

#4. Condicionales y ciclos
#condicionales if, elif(else if) y else
if edad >= 18:
    print("Caducada para nicopo")
elif edad == 17:
    print("Casi expira")
else:
    print("Perfecta para nicopo")

#Ciclo for clasico (equivalente a for(int=i=0;i<3;i++))
for i in range(3):
    print("Iteracion",i)