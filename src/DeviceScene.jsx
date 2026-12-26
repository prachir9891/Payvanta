import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'

function material(color, metalness = 0, roughness = 0.32) {
  return new THREE.MeshStandardMaterial({ color, metalness, roughness })
}

function mesh(parent, geometry, surface, x, y, z) {
  const object = new THREE.Mesh(geometry, surface)
  object.position.set(x, y, z)
  parent.add(object)
  return object
}

function box(parent, w, h, d, radius, surface, x, y, z) {
  return mesh(parent, new RoundedBoxGeometry(w, h, d, 5, radius), surface, x, y, z)
}

function customTexture(width, height, draw) {
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  draw(canvas.getContext('2d'))
  const map = new THREE.CanvasTexture(canvas)
  map.colorSpace = THREE.SRGBColorSpace
  return new THREE.MeshBasicMaterial({ map, transparent: true })
}

function smartphone() {
  const phone = new THREE.Group()
  const rim = material('#e6a5bc', 0.86, 0.19)
  const glass = material('#391427', 0.4, 0.21)
  box(phone, 2.72, 5.48, 0.31, 0.15, rim, 0, 0, 0)
  box(phone, 2.66, 5.42, 0.22, 0.1, glass, 0, 0, 0.08)
  const screen = customTexture(600, 1240, ctx => {
    const gradient = ctx.createLinearGradient(120, 0, 490, 1240)
    gradient.addColorStop(0, '#fffafd')
    gradient.addColorStop(0.55, '#ffe7ee')
    gradient.addColorStop(1, '#ffaac6')
    ctx.fillStyle = gradient
    ctx.beginPath()
    ctx.roundRect(0, 0, 600, 1240, 80)
    ctx.fill()
    ctx.clip()
    for (let i = 0; i < 8; i++) {
      ctx.strokeStyle = 'rgba(255,255,255,0.48)'
      ctx.lineWidth = 3
      ctx.beginPath()
      ctx.arc(300, 550, 250 + i * 38, 0, Math.PI * 2)
      ctx.stroke()
    }
    ctx.fillStyle = '#391427'
    ctx.beginPath()
    ctx.roundRect(229, 23, 142, 38, 30)
    ctx.fill()
    ctx.fillStyle = '#602841'
    ctx.beginPath()
    ctx.arc(345, 42, 10, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = '#51182d'
    ctx.textAlign = 'center'
    ctx.font = 'bold 28px Arial'
    ctx.fillText('9:41', 92, 56)
    ctx.fillRect(491, 36, 45, 20)
    ctx.fillRect(538, 41, 4, 10)
    for (let i = 0; i < 4; i++) ctx.fillRect(445 + i * 9, 50 - i * 5, 6, 6 + i * 5)
    ctx.fillStyle = '#651934'
    ctx.font = 'bold 48px Arial'
    ctx.fillText('Device secured', 300, 920)
    ctx.font = '31px Arial'
    ctx.fillText('EMI plan active', 300, 980)
    ctx.beginPath()
    ctx.roundRect(208, 1200, 184, 10, 8)
    ctx.fill()
  })
  mesh(phone, new THREE.PlaneGeometry(2.52, 5.2), screen, 0, 0, 0.193)
  for (const y of [1.3, 0.69, -0.32]) {
    box(phone, 0.055, 0.48, 0.15, 0.025, rim, 1.365, y, 0)
  }
  return phone
}

function securityShield() {
  const group = new THREE.Group()
  const shape = new THREE.Shape()
  shape.moveTo(0, 1.13)
  shape.bezierCurveTo(0.34, 0.95, 0.59, 0.84, 0.91, 0.8)
  shape.lineTo(0.88, 0.03)
  shape.bezierCurveTo(0.84, -0.54, 0.42, -0.91, 0, -1.12)
  shape.bezierCurveTo(-0.42, -0.91, -0.84, -0.54, -0.88, 0.03)
  shape.lineTo(-0.91, 0.8)
  shape.bezierCurveTo(-0.59, 0.84, -0.34, 0.95, 0, 1.13)
  const edge = new THREE.ExtrudeGeometry(shape, {
    depth: 0.16, bevelThickness: 0.06, bevelSize: 0.07, bevelSegments: 6, curveSegments: 32,
  })
  mesh(group, edge, material('#ffb2cc', 0.45, 0.16), 0, 0, 0)
  const panel = mesh(group, edge, material('#c32a5c', 0.36, 0.24), 0, 0, 0.1)
  panel.scale.set(0.92, 0.92, 0.87)
  const white = material('#ffffff', 0.1, 0.24)
  const shackle = new THREE.CurvePath()
  shackle.add(new THREE.LineCurve3(new THREE.Vector3(-0.23, 0, 0), new THREE.Vector3(-0.23, 0.22, 0)))
  shackle.add(new THREE.CubicBezierCurve3(
    new THREE.Vector3(-0.23, 0.22, 0), new THREE.Vector3(-0.23, 0.56, 0),
    new THREE.Vector3(0.23, 0.56, 0), new THREE.Vector3(0.23, 0.22, 0)
  ))
  shackle.add(new THREE.LineCurve3(new THREE.Vector3(0.23, 0.22, 0), new THREE.Vector3(0.23, 0, 0)))
  mesh(group, new THREE.TubeGeometry(shackle, 40, 0.061, 16), white, 0, 0, 0.35)
  box(group, 0.8, 0.62, 0.16, 0.095, white, 0, -0.17, 0.36)
  const keyhole = material('#991a48')
  mesh(group, new THREE.SphereGeometry(0.078, 32, 16), keyhole, 0, -0.1, 0.425)
  box(group, 0.07, 0.15, 0.03, 0.015, keyhole, 0, -0.184, 0.445)
  return group
}

function coin() {
  const group = new THREE.Group()
  const gold = material('#ffba30', 0.65, 0.25)
  const border = mesh(group, new THREE.CylinderGeometry(0.56, 0.56, 0.15, 80), gold, 0, 0, 0)
  border.rotation.x = Math.PI / 2
  mesh(group, new THREE.TorusGeometry(0.48, 0.034, 16, 80), material('#ffdd76', 0.45), 0, 0, 0.078)
  const symbol = customTexture(256, 256, ctx => {
    ctx.font = 'bold 188px Arial'
    ctx.textAlign = 'center'
    ctx.fillStyle = '#fff7cb'
    ctx.shadowColor = '#ae6506'
    ctx.shadowOffsetY = 6
    ctx.fillText('₹', 128, 195)
  })
  mesh(group, new THREE.PlaneGeometry(0.85, 0.85), symbol, 0, 0, 0.09)
  return group
}

function activationKey() {
  const group = new THREE.Group()
  const gold = material('#ffbb53', 0.65, 0.22)
  mesh(group, new THREE.TorusGeometry(0.52, 0.19, 32, 64), gold, 0, 0.86, 0)
  box(group, 0.34, 1.92, 0.3, 0.09, gold, 0, -0.58, 0)
  box(group, 0.62, 0.31, 0.3, 0.075, gold, 0.22, -1.3, 0)
  box(group, 0.51, 0.31, 0.3, 0.075, gold, 0.17, -0.77, 0)
  return group
}

function partnerScene(scene, variant) {
  const item = variant === 'keys' ? activationKey() : variant === 'payments' ? coin() : securityShield()
  const ring = mesh(scene, new THREE.TorusGeometry(2.06, 0.058, 24, 120),
    material('#ffc483', 0.68, 0.17), 0, -0.62, 0)
  ring.rotation.set(1.32, 0.48, -0.04)
  const accent = variant === 'payments' ? securityShield() : coin()
  accent.scale.setScalar(variant === 'payments' ? 0.55 : 0.78)
  item.scale.setScalar(variant === 'keys' ? 0.95 : variant === 'payments' ? 2.45 : 1.3)
  scene.add(item, accent)
  return (t, x, y) => {
    item.position.y = Math.sin(t * 1.4) * 0.09
    item.rotation.set(y * 0.18, -0.32 + Math.sin(t) * 0.18 + x * 0.3, variant === 'keys' ? -0.68 : -0.14)
    accent.position.set(-1.78, -0.85 + Math.sin(t * 1.7) * 0.12, 0.9)
    accent.rotation.set(0.22, 0.38 + Math.sin(t) * 0.2, -0.24)
  }
}

function phoneScene(scene) {
  const phone = smartphone()
  const shield = securityShield()
  const rupee = coin()
  const orbit = mesh(scene, new THREE.TorusGeometry(2.42, 0.076, 24, 160),
    material('#ffc483', 0.68, 0.17), 0, -0.96, 0)
  orbit.rotation.set(1.36, 0.42, 0.08)
  phone.add(shield)
  scene.add(phone, rupee)
  return (t, x, y) => {
    phone.position.y = 0.09 + Math.sin(t * 1.5) * 0.09
    phone.rotation.set(-0.12 + y * 0.09, -0.43 + Math.sin(t * 0.8) * 0.09 + x * 0.19, -0.21)
    shield.position.set(0, 0.29, 0.34 + Math.sin(t * 1.5) * 0.06)
    orbit.rotation.y = 0.42 + Math.sin(t * 0.7) * 0.06
    rupee.position.set(-2.07, -1.77 + Math.sin(t * 1.7) * 0.1, 0.9)
    rupee.rotation.set(0.25, 0.42 + Math.sin(t * 1.2) * 0.24, -0.32)
  }
}

export default function DeviceScene({ variant }) {
  const ref = useRef(null)
  useEffect(() => {
    const canvas = ref.current
    const context = canvas.getContext('webgl2', { alpha: true, antialias: true })
    if (!context) return
    const renderer = new THREE.WebGLRenderer({ canvas, context, alpha: true, antialias: true })
    canvas.classList.add('ready')
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100)
    camera.position.z = variant ? 10 : 12.6
    const generator = new THREE.PMREMGenerator(renderer)
    const room = new RoomEnvironment()
    const environment = generator.fromScene(room)
    scene.environment = environment.texture
    room.dispose()
    generator.dispose()
    const light = new THREE.DirectionalLight('#ffffff', 2.4)
    light.position.set(-3, 5, 7)
    scene.add(light, new THREE.HemisphereLight('#fff6fa', '#f9a6bd', 1.6))
    const move = variant ? partnerScene(scene, variant) : phoneScene(scene)
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    let frame
    let visible = true
    let x = 0
    let y = 0
    function draw(time = 0) {
      const t = reduced.matches ? 0 : time / 1000
      move(t, x, y)
      renderer.render(scene, camera)
    }
    function animate(time) {
      draw(time)
      frame = requestAnimationFrame(animate)
    }
    function updateMotion() {
      cancelAnimationFrame(frame)
      if (visible && !reduced.matches) frame = requestAnimationFrame(animate)
      else if (visible) draw()
    }
    function pointer(event) {
      const bounds = canvas.getBoundingClientRect()
      x = (event.clientX - bounds.left) / bounds.width - 0.5
      y = (event.clientY - bounds.top) / bounds.height - 0.5
    }
    const resize = new ResizeObserver(() => {
      renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
      renderer.setSize(canvas.clientWidth, canvas.clientHeight, false)
      camera.aspect = canvas.clientWidth / canvas.clientHeight
      camera.updateProjectionMatrix()
      draw()
    })
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      updateMotion()
    })
    resize.observe(canvas)
    observer.observe(canvas)
    reduced.addEventListener('change', updateMotion)
    canvas.addEventListener('pointermove', pointer)
    return () => {
      cancelAnimationFrame(frame)
      resize.disconnect()
      observer.disconnect()
      reduced.removeEventListener('change', updateMotion)
      canvas.removeEventListener('pointermove', pointer)
      scene.traverse(object => {
        object.geometry?.dispose()
        object.material?.map?.dispose()
        object.material?.dispose()
      })
      environment.dispose()
      renderer.dispose()
    }
  }, [variant])
  return <canvas ref={ref} className="absolute inset-0 size-full" aria-hidden="true" />
}
