# Project Images Structure

This folder contains images for your portfolio projects, organized by category and project.

## Folder Structure

```
src/data/projects/
├── game-development/
│   ├── 4v4-space/           # Raw Thrills arcade game
│   ├── plants-vs-zombies/   # JavaFX game engine
│   └── tetris-doodle-jump/  # Classic game implementations
├── robotics-ai/
│   ├── robotic-arm/          # 4DOF Arduino/Kinect project
│   └── go-agent-bot/        # PyTorch AI agent
└── programming/
    ├── thelingogenie/       # Language learning website
    ├── raytracer/           # C++ raytracer
    └── cs15-autograder/     # Automated grading system
```

## How to Add Images

1. **Add images** to the appropriate project folder
2. **Supported formats**: .jpg, .jpeg, .png, .webp, .gif
3. **Recommended naming**: Use descriptive names like `screenshot-1.jpg`, `demo-video.gif`, `code-snippet.png`
4. **Image sizes**: 
   - Screenshots: 800x600px or similar
   - Code snippets: 1200x800px for readability
   - Demo videos: Convert to GIF for web display

## Usage in Components

Images will be automatically imported and used in the project cards. The component will cycle through all images in each project folder.

## Tips

- Use high-quality images that showcase your work effectively
- Include both technical screenshots and user-facing interfaces
- Consider adding before/after comparisons for design projects
- Keep file sizes reasonable for web performance
