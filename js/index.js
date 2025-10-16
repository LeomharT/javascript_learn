var canvas=document.getElementById("canvas")


var context=canvas.getContext("2d")

context.width=canvas.width

context.height=canvas.height

context.beginPath()

context.moveTo(75,50)
context.lineTo(100,75)
context.lineTo(100,25)
context.closePath()
console.log(context)
context.stroke()