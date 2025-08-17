# 3D Motor Model Setup

## Adding Your .glb File

1. **Place your .glb file** in the `public/` folder
2. **Rename it to `motor.glb`** (or update the URL in `Motor3D.jsx`)

## Features

- **Interactive 3D Model**: Users can rotate, zoom, and pan the motor
- **Automatic Animation**: The model rotates slowly and has a subtle floating effect
- **Built-in Animations**: If your .glb file contains animations, they will be automatically detected
- **Responsive Design**: Works on all screen sizes
- **Professional Lighting**: Includes ambient, directional, and point lighting

## Customization

### Change Model URL
Update the `url` prop in `Motor3D.jsx`:
```jsx
<MotorModel url="/your-model.glb" />
```

### Adjust Animation Speed
Modify the rotation speed in `Motor3D.jsx`:
```jsx
modelRef.current.rotation.y += 0.005  // Change this value
```

### Control Built-in Animations
If your .glb has animations, you can control them by adding animation mixer logic.

## File Structure
```
public/
  ├── motor.glb          # Your 3D model file
  └── ...other files

src/
  ├── components/
  │   └── Motor3D.jsx   # 3D component
  └── App.jsx            # Main app with hero section
```

## Troubleshooting

- **Model not loading**: Check that the .glb file is in the public folder
- **Performance issues**: Optimize your .glb file size
- **Animation not working**: Ensure your .glb file contains animation data
