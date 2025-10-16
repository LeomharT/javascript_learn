const video = document.getElementById("video")
const startVideo = () =>
{
    navigator.getUserMedia(
        { video: {} },
        stream => video.srcObject = stream,
        err => console.error(err)
    )
}

Promise.all([
    faceapi.nets.tinyFaceDetector.loadFromUri("/models"),
    faceapi.nets.faceLandmark68Net.loadFromUri("/models"),
    faceapi.nets.faceRecognitionNet.loadFromUri("/models"),
    faceapi.nets.faceExpressionNet.loadFromUri("/models"),
]).then(startVideo)

video.addEventListener("play", () =>
{
    const canvas = faceapi.createCanvasFromMedia(video)
    document.body.appendChild(canvas)
    const dispalySize = { width: video.width, height: video.height }
    faceapi.matchDimensions(canvas, dispalySize)
    setInterval(async () =>
    {
        const detections = await faceapi.detectAllFaces(video,
            new faceapi.TinyFaceDetectorOptions()).withFaceLandmarks()
            .withFaceExpressions()
        const reSizeDetections = faceapi.resizeResults(detections, dispalySize)
        canvas.getContext("2d").clearRect(0, 0, canvas.width, canvas.height)
        faceapi.draw.drawDetections(canvas, reSizeDetections)
        faceapi.draw.drawFaceLandmarks(canvas, reSizeDetections)
        faceapi.draw.drawFaceExpressions(canvas, reSizeDetections)
    }, 100)
})
