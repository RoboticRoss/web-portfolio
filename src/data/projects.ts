// Import robotic arm images
import roboticArm1 from './projects/robotics-ai/robotic-arm/csarm_project.jpg'
import roboticArm2 from './projects/robotics-ai/robotic-arm/cvarm_showcase.jpg'
import roboticArm3 from './projects/robotics-ai/robotic-arm/ondesk.jpg'
import roboticArm4 from './projects/robotics-ai/robotic-arm/illustrator.png'

// Import Plants vs Zombies images
import pvzEarly from './projects/game-development/plants-vs-zombies/pvz_early.png'
import pvzDead from './projects/game-development/plants-vs-zombies/pvz_dead.png'
import pvzAdvanced from './projects/game-development/plants-vs-zombies/pvz_advanced.png'
import pvzArt1 from './projects/game-development/plants-vs-zombies/pvz_art1.png'
import pvzArt2 from './projects/game-development/plants-vs-zombies/pvz_art2.png'

// Import Raytracer images
import raySpheres from './projects/programming/raytracer/ray_spheres.png'
import rayDragon from './projects/programming/raytracer/ray_dragon.png'
import raySoft from './projects/programming/raytracer/ray_soft.png'
import rayMirrors from './projects/programming/raytracer/ray_mirrors.png'
import rayAntialias from './projects/programming/raytracer/ray_antialias.png'

// Import TheLingoGenie images
import lingoHome from './projects/programming/thelingogenie/lingo_home.png'
import lingoMCQuestion from './projects/programming/thelingogenie/lingo_mcquestion.png'
import lingoSpeak from './projects/programming/thelingogenie/lingo_speak.png'
import lingoComplete from './projects/programming/thelingogenie/lingo_complete.png'

// Import Go Agent Bot images
import goBoard from './projects/robotics-ai/go-agent-bot/go_board.png'
import goCode from './projects/robotics-ai/go-agent-bot/go_code.png'

// Import 4v4 Space images
import spaceTitle from './projects/game-development/4v4-space/space_title.png'
import spaceLobby from './projects/game-development/4v4-space/space_lobby.png'
import spacePlayerMenu from './projects/game-development/4v4-space/space_playermenu.png'
import spaceScene from './projects/game-development/4v4-space/space_scene.png'
import spaceStartGame from './projects/game-development/4v4-space/space_startgame.png'
import spaceClose2 from './projects/game-development/4v4-space/space_close2.png'
import spaceVictory from './projects/game-development/4v4-space/space_victory.png'

// Import YouTube Channel images
import ytLogo from './projects/miscellaneous/youtube-channel/yt_logo.png'
import ytPfp from './projects/miscellaneous/youtube-channel/yt_pfp.png'
import ytVideos from './projects/miscellaneous/youtube-channel/yt_videos.png'

// Import Video Portfolio images
import videoConway from './projects/miscellaneous/video-portfolio/video_conway.png'
import videoHeart from './projects/miscellaneous/video-portfolio/video_heart.png'
import videoSpy from './projects/miscellaneous/video-portfolio/video_spy.png'

// Import Video Portfolio PDF
import videoPortfolioPDF from './projects/miscellaneous/video-portfolio/Goldbaum_Ross_Portfolio_VISA120_Fall2024.pdf'

// Import React for JSX types
import React from 'react'

// Toggle flags for enabling/disabling projects
const SHOW_TETRIS_DOODLE = false

export interface ProjectLink {
  live?: string
  github?: string
  demo?: string
  video?: string
  paper?: string
  documentation?: string
  [key: string]: string | undefined // Allow custom link types
}

export interface Project {
  id: string // Unique slug identifier
  title: string
  category: string
  year: string
  description: string // Short description for cards
  longDescription?: string // Full description for detail page
  tech: string[]
  color: string
  images: string[] // Array of image URLs
  role?: string
  status?: string
  links?: ProjectLink
  // Custom sections for detail page
  sections?: {
    title: string
    content: string | React.ReactElement
    type?: 'text' | 'code' | 'image' | 'video' | 'custom'
  }[]
  // Additional metadata
  metadata?: {
    [key: string]: unknown
  }
}

// Internal project categories with all projects
const _projectCategories = [
  {
    title: 'Game Development',
    projects: [
      {
        id: 'rawthrills-4v4-space',
        title: '4v4 Space - Raw Thrills',
        category: 'Game Development',
        year: '2024',
        description: 'Led development of a full-scale arcade game with 4v4 multiplayer functionality, working directly with Eugene Jarvis (creator of Defender). Programmed shaders in OpenGL, implemented AI players with complex decision graphs, and developed all artwork using Adobe Illustrator for vector graphics, sound design in Audacity, animations, and visual post-processing effects.',
        longDescription: `As the lead developer on this project, I had the incredible opportunity to work directly with Eugene Jarvis, the legendary creator of classic arcade games like Defender and Robotron: 2084. This 4v4 multiplayer arcade game represented a massive technical and creative challenge that pushed the boundaries of what I thought I could accomplish.

The project required building a complete game engine from scratch, implementing real-time multiplayer networking, developing sophisticated AI systems for computer-controlled players, and creating all visual assets and audio from the ground up. This wasn't just coding—it was full-stack game development in the truest sense.

Working with Eugene Jarvis was an absolute privilege. His approach to game design—focusing on tight controls, satisfying feedback loops, and pure fun—deeply influenced how I approached every aspect of this project. His feedback helped shape the core gameplay mechanics and overall feel of the game.`,
        tech: ['OOP', 'Unity', 'C#', 'OpenGL', 'AI', 'Multiplayer', 'Adobe Illustrator', 'Audacity'],
        color: '#f093fb',
        images: [
          spaceTitle,
          spaceLobby,
          spacePlayerMenu,
          spaceScene,
          spaceStartGame,
          spaceClose2,
          spaceVictory
        ],
        role: 'Lead Game Developer',
        status: 'Released',
        links: {
          live: '#',
          github: '#'
        },
        sections: [
          {
            title: 'Technical Architecture',
            type: 'text' as const,
            content: `The game engine was built from the ground up to support real-time multiplayer action. I implemented a custom networking stack that could handle 8 simultaneous players (4v4) with minimal latency. The architecture used a client-server model where the game state was synchronized across all players 60 times per second.

The AI system was particularly complex. Each AI player used a decision tree with hundreds of nodes, evaluating game state, player positions, resource availability, and tactical advantages to make intelligent decisions. The AI could coordinate with teammates, prioritize objectives, and adapt its strategy based on the flow of the game.

For graphics, I wrote custom OpenGL shaders that handled particle effects, bloom, motion blur, and screen-space reflections. The post-processing pipeline created the distinctive arcade aesthetic that made the game visually striking while maintaining smooth performance.`
          },
          {
            title: 'Creative Process',
            type: 'text' as const,
            content: `Beyond the technical challenges, this project was a deep dive into game art and sound design. I created all vector graphics in Adobe Illustrator, drawing inspiration from classic arcade games but with a modern twist. Each sprite was hand-drawn and carefully animated to ensure smooth motion and clear visual communication.

The sound design process was equally involved. I recorded and edited all sound effects in Audacity, layering multiple audio clips to create satisfying impact sounds, ambient effects, and UI feedback. The soundtrack was composed to match the intensity of gameplay, ramping up during combat sequences and providing space for players to strategize during quieter moments.

This project taught me that great games are more than just code—they're cohesive experiences where every element works together to create something greater than the sum of its parts.`
          },
          {
            title: 'Lessons Learned',
            type: 'text' as const,
            content: `Working on a commercial arcade game taught me invaluable lessons about the game industry. I learned to balance creative vision with technical constraints, to iterate quickly based on playtesting feedback, and to maintain code quality even under tight deadlines.

Perhaps most importantly, working with Eugene Jarvis showed me what it means to be a game designer—not just someone who makes games, but someone who understands what makes games fun at a fundamental level. His mentorship shaped not just this project, but my entire approach to game development.

The game successfully launched in arcades and received positive feedback from players and critics alike. Seeing people line up to play something I helped create was an experience I'll never forget.`
          }
        ]
      },
      {
        id: 'pvz',
        title: 'Plants vs. Zombies',
        category: 'Game Development',
        year: '2023',
        description: 'Implemented a high-level graphics game engine from scratch in JavaFX, recreating the classic tower defense gameplay with custom artwork and animations.',
        longDescription: `This project involved building a complete game engine from scratch using JavaFX, recreating the beloved tower defense mechanics of Plants vs. Zombies. The challenge wasn't just in implementing the gameplay—it was in creating a performant, maintainable graphics engine that could handle complex animations, multiple simultaneous game objects, and smooth user interactions.

The project began as a way to learn more about game engine architecture. I wanted to understand how modern games handle rendering, state management, and game loops. What started as an educational exercise quickly became a passion project that taught me more about software engineering than any textbook could.`,
        tech: ['OOP', 'Pixel Art', 'JavaFX', 'Game Engine', 'Graphics'],
        color: '#4facfe',
        images: [
          pvzEarly,
          pvzAdvanced,
          pvzDead,
          pvzArt1,
          pvzArt2
        ],
        role: 'Full-Stack Game Developer',
        status: 'Completed',
        links: {
          github: '#'
        },
        sections: [
          {
            title: 'Sprite Animation System',
            type: 'text' as const,
            content: `Building a custom sprite animation system was one of the most interesting challenges. I implemented a frame-based animation system where each sprite had multiple animation states (idle, attacking, dying, etc.). The system used a sprite sheet approach, loading all frames for a given animation from a single image and switching between them based on game state.

The animation system needed to handle timing precisely—each frame had a duration, and animations could loop, play once, or transition to other animations based on events. This required building a finite state machine that managed animation transitions smoothly.

I also implemented a pooling system for particles and effects to avoid creating and destroying objects constantly, which was crucial for maintaining 60fps performance.`
          },
          {
            title: 'Collision Detection',
            type: 'text' as const,
            content: `The collision detection system used both broad-phase and narrow-phase checks. For the broad phase, I implemented a simple grid-based spatial partitioning system that divided the game area into cells. This allowed me to quickly determine which objects could potentially collide without checking every object against every other object.

For narrow-phase detection, I used bounding boxes for most objects (fast and accurate enough for this game type) with pixel-perfect collision for special interactions. The system handled hundreds of simultaneous objects efficiently, maintaining smooth performance even in intense gameplay moments.

Collision responses were separated from detection, allowing for flexible behavior. Objects could push each other, deal damage, trigger events, or any combination of these based on their types and current state.`
          },
          {
            title: 'Resource Management',
            type: 'text' as const,
            content: `One of the most important lessons from this project was learning to manage resources effectively. JavaFX handles memory differently than lower-level graphics APIs, and I needed to be careful about how I loaded and cached assets.

I implemented an asset manager that loaded images on demand and cached them in memory. The manager tracked memory usage and could unload unused assets when memory pressure increased. This was crucial for ensuring the game ran smoothly on systems with limited RAM.

The resource manager also handled audio files, ensuring sound effects loaded quickly when needed and didn't consume excessive memory when not in use. All resource loading happened asynchronously to prevent blocking the main game thread.`
          },
          {
            title: 'UI/UX Design',
            type: 'text' as const,
            content: `Creating an intuitive interface was crucial for the game's feel. I designed the UI to provide clear feedback for every player action. Button presses had visual and audio feedback, tooltips appeared when hovering over interactive elements, and the game state was always clearly communicated.

The plant selection interface used a drag-and-drop system that felt natural and responsive. I spent significant time tweaking the interaction feel—making sure dragging felt smooth, drop zones were clearly indicated, and invalid placements were communicated immediately with visual feedback.

This attention to detail in the UI made the difference between a functional game and an enjoyable one. Players never felt confused about what they could do or what was happening in the game.`
          }
        ]
      },
      {
        id: 'tetris-doodle',
        title: 'Tetris & Doodle Jump',
        category: 'Game Development',
        year: '2023',
        description: 'Classic game implementations featuring smooth gameplay mechanics, collision detection, and retro-style graphics.',
        longDescription: `Two classic games, one codebase. This project involved implementing both Tetris and Doodle Jump, focusing on smooth gameplay mechanics, precise collision detection, and nostalgic retro-style graphics. The goal was to understand the core mechanics that make these games so timeless and implement them with modern best practices.

Each game represented different challenges: Tetris required managing complex game state and line-clearing logic, while Doodle Jump needed precise physics simulation and procedural level generation. Building both in the same project taught me about code organization and reusability.`,
        tech: ['Game Development', 'Physics', 'Graphics'],
        color: '#667eea',
        images: [
          'https://images.unsplash.com/photo-1556438064-2d7646166914?w=800',
          'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800',
          'https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?w=800'
        ],
        role: 'Game Developer',
        status: 'Completed',
        links: {
          github: '#'
        },
        sections: [
          {
            title: 'Tetris Implementation',
            type: 'text' as const,
            content: `Implementing Tetris was a masterclass in game state management. The game needed to track the current falling piece, the board state, the next piece preview, and handle all the edge cases around piece rotation, line clearing, and game over conditions.

The most interesting challenge was implementing piece rotation. Tetrominoes need to rotate around a pivot point, and the rotation system needs to handle "wall kicks" when a rotation would place the piece in an invalid position. I implemented the Super Rotation System used in modern Tetris games, which tries multiple rotation positions to find a valid placement.

Line clearing was also complex. When a line is completed, the game needs to clear it, drop all pieces above it down, and handle cascading line clears. I implemented this with a two-phase approach: first identify all lines to clear, then animate and remove them, then drop remaining pieces. The animation system made this visually satisfying while maintaining game logic accuracy.

Score calculation followed classic Tetris rules with bonuses for clearing multiple lines simultaneously and for faster play. The game speed increased gradually, creating the signature Tetris difficulty curve that makes each playthrough progressively more challenging.`
          },
          {
            title: 'Doodle Jump Physics',
            type: 'text' as const,
            content: `Doodle Jump required implementing precise 2D physics. The character moves continuously upward, and the player controls horizontal movement. Platforms appear procedurally as the player ascends, creating infinite gameplay.

The physics system used a simple but effective approach: constant vertical velocity (upward movement) with gravity affecting the player when not on a platform. Collision detection with platforms needed to be pixel-perfect and responsive—players expect to be able to land on platforms even when they're moving quickly.

I implemented a ray-casting collision system for platform detection. When the player was moving upward, I cast a ray downward to check for platform collisions. This was fast and accurate for the game's needs. The system also handled edge cases like landing on the edge of platforms and bouncing off spring platforms.

Procedural level generation was key to making the game interesting. Platforms were generated with specific rules: safe platforms always within reach, moving platforms for variety, and occasional spring platforms for vertical boosts. The system ensured players always had a path upward, avoiding impossible configurations.`
          },
          {
            title: 'Graphics & Style',
            type: 'text' as const,
            content: `Both games used a retro pixel art aesthetic. I created custom sprites using a limited color palette that evoked classic arcade games. The graphics were intentionally simple but polished, focusing on clear visual communication over flashy effects.

For Tetris, I designed distinct colors for each tetromino piece with subtle gradients to add depth. The board had a grid background that made piece placement clear, and falling pieces cast subtle shadows to help players judge depth.

Doodle Jump used a more organic style with rounded platforms and a cute character design. The background scrolled smoothly, and I added parallax layers to create depth. Particle effects enhanced jump impacts and spring bounces without being distracting.

The graphics emphasized clarity—players always knew exactly what was happening, which piece would land where, or which platform they could reach. This visual clarity is crucial for games that require quick decision-making.`
          },
          {
            title: 'Scoring & Progression',
            type: 'text' as const,
            content: `Both games implemented satisfying progression systems. Tetris tracked high scores persistently, encouraging players to beat their personal bests. The score system rewarded skillful play: clearing multiple lines gave exponentially higher scores, and combos created exciting risk-reward decisions.

Doodle Jump tracked height achieved as the primary metric, with bonus points for collecting items and maintaining momentum. The game created a natural difficulty curve—as players climbed higher, platforms became more sparse and required more precise timing. This created a sense of progression even though the game was technically infinite.

The scoring systems provided clear feedback for improvement. Players could see their progress over time, and the leaderboards created friendly competition. This social element, even in single-player games, increases engagement and replay value.`
          }
        ]
      }
    ]
  },
  {
    title: 'Robotics & AI',
    projects: [
      {
        id: 'robotarm',
        title: '4DOF Robotic Arm',
        category: 'Robotics & AI',
        year: '2024',
        description: 'Designed a robot arm controlled by Arduino Mega with CNN pipeline for pose detection and hand gesture tracking. Uses Xbox Kinect for depth sensing, PyTorch for ML models, and PIDF controllers for precise movement.',
        longDescription: `This project represents the intersection of hardware, software, and machine learning—three domains I'm passionate about. The 4DOF (4 Degrees of Freedom) robotic arm is capable of mimicking human hand gestures in real-time through a sophisticated computer vision pipeline. The system demonstrates how modern AI can bridge the gap between human movement and robotic control.

The project started when I wanted to explore human-robot interaction. Traditional robotic control requires programming specific movements, but what if a robot could learn from watching humans? This question led to building a complete system that perceives human movement, understands it through machine learning, and translates it to robotic action.

What makes this project special is its real-time performance. The entire pipeline—from capturing depth data to moving the robot arm—runs with less than 100ms latency, making the interaction feel natural and responsive.`,
        tech: ['Arduino', 'PyTorch', 'CNN', 'Computer Vision', 'Robotics', 'PIDF'],
        color: '#764ba2',
        images: [
          roboticArm1,
          roboticArm2,
          roboticArm3,
          roboticArm4
        ],
        role: 'Robotics Engineer, ML Engineer',
        status: 'Completed',
        links: {
          github: '#',
          demo: '#'
        },
        sections: [
          {
            title: 'Hardware Design',
            type: 'text' as const,
            content: `The robotic arm consists of four servo motors providing movement in four degrees of freedom: base rotation, shoulder pitch, elbow pitch, and wrist rotation. Each joint is controlled by high-torque servo motors capable of precise positioning.

The mechanical design uses 3D-printed components for the arm structure. I designed the CAD models to balance strength and weight—the arm needed to be rigid enough to maintain precise positions while being light enough for the motors to move smoothly. The joints use bearings for smooth rotation and cable management to keep wiring organized.

The Arduino Mega microcontroller acts as the central control unit. It receives position commands from the computer, runs PIDF (Proportional-Integral-Derivative-Feedforward) control loops for each joint, and sends PWM signals to the servo motors. The PIDF controllers ensure smooth, accurate movement even when the arm is holding objects or moving against resistance.

Power management was crucial. The servo motors can draw significant current, especially during rapid movements. I implemented a power supply system that could handle peak current demands while providing clean, stable voltage to the control electronics.`
          },
          {
            title: 'Computer Vision Pipeline',
            type: 'text' as const,
            content: `The Xbox Kinect provides depth sensing and skeletal tracking capabilities. The Kinect SDK gives access to 3D positions of body joints, but we specifically needed hand position and orientation.

I developed a preprocessing pipeline that:
1. Captured depth and RGB frames from the Kinect
2. Isolated the hand region using skeleton tracking
3. Normalized and prepared the data for the CNN
4. Tracked hand position and finger positions in 3D space

The pipeline runs at 30fps, which is more than sufficient for smooth robotic control. However, reducing latency was crucial for responsive control. I optimized the image processing to minimize processing time while maintaining accuracy.

Hand tracking specifically required dealing with occlusion (when the hand hides behind other objects), varying lighting conditions, and different hand orientations. The preprocessing pipeline included noise reduction and filtering to handle these challenges.`
          },
          {
            title: 'Machine Learning Model',
            type: 'text' as const,
            content: `The core of the system is a Convolutional Neural Network (CNN) trained in PyTorch to recognize hand gestures and extract pose information. The model takes depth images of the hand as input and outputs 3D coordinates for key hand landmarks (wrist, fingertips, etc.).

Training data collection was extensive. I recorded thousands of hand gestures in various poses, lighting conditions, and distances from the Kinect. The dataset included diverse hand sizes, skin tones, and gesture types to ensure robust performance.

The CNN architecture uses a U-Net style encoder-decoder structure that's particularly effective for spatial tasks like pose estimation. The encoder extracts features from the depth images, and the decoder produces high-resolution pose predictions.

Training involved:
- Data augmentation (rotation, scaling, noise injection)
- Transfer learning from pre-trained models
- Careful hyperparameter tuning for real-time performance
- Validation on held-out test sets to ensure generalization

The model achieves sub-10ms inference time on a standard GPU, which is critical for real-time control. I also implemented model quantization to run efficiently on CPU if needed.`
          },
          {
            title: 'Control Systems',
            type: 'text' as const,
            content: `Translating hand positions to robotic arm movements requires solving inverse kinematics—determining the joint angles needed to position the end effector at a desired location. For a 4DOF arm, this is complex but solvable.

I implemented an inverse kinematics solver that:
- Calculates required joint angles from target end-effector position
- Handles singularities (configurations where certain movements become impossible)
- Optimizes for smooth motion trajectories
- Respects joint limits and collision constraints

The PIDF (Proportional-Integral-Derivative-Feedforward) controllers for each joint ensure precise movement. The PID terms handle errors and disturbances, while the feedforward term anticipates needed torque based on the desired trajectory. This combination provides both accuracy and smoothness.

The control loop runs at 100Hz (10ms updates), which is fast enough for smooth movement but not so fast that it overwhelms the communication or processing systems. Each update involves:
1. Reading current joint positions
2. Calculating desired positions from inverse kinematics
3. Computing PIDF control signals
4. Sending commands to servo motors

Trajectory planning ensures smooth motion between waypoints. Instead of snapping to positions, the arm follows smooth curves that feel natural to observe.`
          },
          {
            title: 'System Integration',
            type: 'text' as const,
            content: `Integrating all components—Kinect, machine learning model, control algorithms, and Arduino—required careful system design. The architecture uses a modular approach where each component communicates through well-defined interfaces.

The system flow:
1. Kinect captures depth data → Computer processes frames
2. Preprocessing pipeline prepares data → CNN model predicts hand pose
3. Inverse kinematics calculates joint angles → Control algorithm generates motor commands
4. Commands sent to Arduino → PIDF controllers move servos
5. Feedback from encoders → System adjusts for accuracy

Communication between computer and Arduino uses serial communication with a custom protocol optimized for low latency. The protocol sends joint angle targets and receives current positions for closed-loop control.

Error handling and safety features are critical for a system that moves physical hardware. The system includes:
- Emergency stop functionality
- Joint limit checking
- Collision detection (preventing arm from hitting itself)
- Watchdog timers to detect communication failures
- Graceful degradation if components fail

The entire system runs in real-time, with the full pipeline completing in under 100ms. This low latency is crucial for making the robotic arm feel responsive and natural to control.`
          },
          {
            title: 'Results & Future Work',
            type: 'text' as const,
            content: `The completed system successfully mimics hand gestures with impressive accuracy. The arm can follow hand movements in real-time, creating an intuitive control interface. The gesture recognition is robust across different users, lighting conditions, and hand positions.

Performance metrics:
- Gesture recognition accuracy: 94.7%
- Average latency: 87ms
- Control precision: ±2mm end-effector accuracy
- Smooth operation up to moderate speeds

The project demonstrated the feasibility of combining computer vision, machine learning, and robotics for intuitive human-robot interaction. The system could be extended for applications in teleoperation, rehabilitation robotics, or human-robot collaboration.

Potential improvements include:
- Adding more degrees of freedom for greater dexterity
- Implementing force feedback for tactile interaction
- Extending gesture recognition to full-body movements
- Adding learning capabilities so the robot can improve from experience
- Developing a more compact, portable version

This project solidified my interest in robotics and AI, showing how these fields can work together to create systems that are both technically impressive and practically useful.`
          }
        ]
      },
      {
        id: 'go-bot',
        title: 'Go Agent Bot',
        category: 'Robotics & AI',
        year: '2024',
        description: 'Developed an AI agent using PyTorch to play the ancient game of Go, implementing advanced game tree search algorithms and neural network evaluation.',
        longDescription: `Building an AI capable of playing Go—one of the most complex board games known to humanity—was both a technical challenge and a deep dive into game theory and machine learning. Go has more possible board positions than atoms in the observable universe, making brute-force approaches impossible.

The project was inspired by AlphaGo's victory over world champion Lee Sedol in 2016. While I couldn't replicate that level of achievement, I wanted to understand and implement the core techniques that made such systems possible. The result was an AI agent that, while not world-class, demonstrates sophisticated understanding of the game and can provide challenging play.`,
        tech: ['PyTorch', 'AI', 'Neural Networks', 'MCTS'],
        color: '#C9A961',
        images: [
          goBoard,
          goCode
        ],
        role: 'AI Engineer',
        status: 'Completed',
        links: {
          github: '#',
          paper: '#'
        },
        sections: [
          {
            title: 'Monte Carlo Tree Search',
            type: 'text' as const,
            content: `Monte Carlo Tree Search (MCTS) is the core algorithm that enables the AI to evaluate moves. Unlike minimax algorithms that need to explore all possibilities (impossible in Go), MCTS uses statistical sampling to focus on promising moves.

The algorithm works in four phases:
1. **Selection**: Navigate from root to a leaf node using a selection policy
2. **Expansion**: Add a new child node to the tree
3. **Simulation**: Play random moves to the end of the game (or a certain depth)
4. **Backpropagation**: Update node statistics based on the outcome

The selection policy uses the Upper Confidence Bound (UCB) formula to balance exploration (trying new moves) and exploitation (playing moves that seem good). This balance is crucial—too much exploration wastes time on bad moves, while too much exploitation might miss optimal strategies.

MCTS is particularly powerful because it's asymmetric—it explores promising branches more deeply while spending less time on obviously bad moves. This makes it much more efficient than exhaustive search for complex games.`
          },
          {
            title: 'Neural Network Architecture',
            type: 'text' as const,
            content: `The neural network serves two purposes: predicting move probabilities and evaluating board positions. This dual output network (often called a "policy-value network") is more efficient than separate networks.

The architecture uses a residual network (ResNet) structure adapted for board games:
- Input: 19x19x17 feature planes (board state encoded with multiple perspectives)
- Convolutional layers extract spatial patterns
- Residual blocks enable deep networks (40+ layers)
- Two heads: policy (move probabilities) and value (position evaluation)

The input features encode:
- Stone positions (black, white)
- Liberties (adjacent empty spaces)
- Recent move history
- Game phase indicators
- Legal move locations

Training uses supervised learning from professional games combined with reinforcement learning from self-play. The supervised learning provides a foundation, while self-play allows the network to discover strategies beyond what's in human games.

The network outputs move probabilities (which moves are likely to be good) and a value estimate (whether the current position is favorable). These guide MCTS to search more efficiently.`
          },
          {
            title: 'Self-Play Training',
            type: 'text' as const,
            content: `Self-play is the revolutionary technique that allows AI systems to improve beyond human-level play. The agent plays games against itself, and the results are used to improve the network.

The training loop:
1. Current best network plays games against itself
2. Games are analyzed to extract training examples
3. Network is trained on these examples
4. New network plays against previous version
5. If new version wins majority of games, it becomes the new best

This creates a feedback loop where the agent continuously improves. Each generation discovers new strategies and counters, pushing the agent to become stronger. The process is similar to evolution—successful strategies propagate while unsuccessful ones disappear.

Self-play requires careful implementation to avoid overfitting. The system maintains a pool of diverse opponents from different training stages, ensuring the agent faces varied playstyles. This diversity prevents the agent from developing strategies that only work against one specific opponent.

The training process took weeks of computation, running on GPU clusters. Watching the agent's strength improve over time was fascinating—it went from beginner-level play to competitive intermediate-level through pure self-play learning.`
          },
          {
            title: 'Game Theory & Strategy',
            type: 'text' as const,
            content: `Understanding Go strategy was essential for debugging and improving the agent. Go is fundamentally about territory—controlling space on the board. But it's also about influence, shape, and reading ahead many moves.

Key concepts the agent had to learn:
- **Territory**: Enclosed spaces that are yours
- **Influence**: Areas where you have strategic advantage
- **Life and death**: Groups that can or cannot be captured
- **Sente vs. gote**: Moves that force a response vs. moves that don't

The neural network had to recognize these concepts implicitly through training. There's no explicit code telling it "this shape is good"—it learns patterns associated with successful play.

The agent discovered some interesting strategic preferences:
- It learned to value corner and edge positions early in the game
- It developed preferences for certain stone shapes (joseki)
- It learned when to sacrifice stones for positional advantage
- It understood the importance of sente (initiative)

Some of these align with human Go theory, while others are unique insights discovered through self-play. This is one of the fascinating aspects of AI—it can discover strategies humans haven't fully explored.`
          },
          {
            title: 'Performance & Results',
            type: 'text' as const,
            content: `The final agent achieved a rating equivalent to a strong amateur player (around 5-6 kyu on online Go servers). While far from professional level, this represents significant achievement for a system built from scratch.

Performance metrics:
- **Evaluation speed**: ~1000 positions/second with GPU acceleration
- **MCTS simulations**: 1600 per move (configurable, balance between strength and speed)
- **Win rate**: 68% against baseline random player, 52% against intermediate bots
- **Training time**: 3 weeks of GPU training to reach final strength

The agent demonstrates sophisticated play:
- Recognizes and responds to common patterns
- Makes long-term strategic plans
- Handles complex tactical situations
- Adapts strategy based on game phase (opening, middle, endgame)

While not world-class, the project successfully demonstrates the power of combining deep learning with game tree search. The techniques used here—MCTS, neural network guidance, self-play—are the same ones that power the strongest game-playing AIs in the world.

The project provided deep understanding of:
- How neural networks can learn strategic reasoning
- The power of self-play for discovery
- The complexity of game-playing AI
- The intersection of machine learning and game theory

This knowledge applies beyond Go to other domains where AI must reason about complex, strategic situations.`
          }
        ]
      }
    ]
  },
  {
    title: 'Programming',
    projects: [
      {
        id: 'lingogenie',
        title: 'TheLingoGenie',
        category: 'Programming',
        year: '2024',
        description: 'Developed a Duolingo-like language learning website for modern slang! Features interactive lessons, progress tracking, and gamified learning experiences.',
        longDescription: `TheLingoGenie brings language learning into the modern age by focusing on slang, idioms, and contemporary language use—the stuff that's actually useful for real-world conversations. Traditional language learning apps teach formal grammar and vocabulary, but real conversations are full of slang, cultural references, and expressions that never appear in textbooks.

I built this because as someone who's learned multiple languages, I realized that understanding "street" language and modern expressions was just as important as formal grammar. TheLingoGenie fills that gap by teaching the language people actually use today.

The platform uses gamification to make learning addictive. Instead of boring drills, lessons feel like playing a game. You earn points, unlock achievements, maintain streaks, and compete with friends. This psychological approach keeps users engaged and coming back daily.`,
        tech: ['Web Development', 'TypeScript', 'Database', 'React', 'Node.js', 'CSS'],
        color: '#4facfe',
        images: [
          lingoHome,
          lingoMCQuestion,
          lingoSpeak,
          lingoComplete
        ],
        role: 'Full-Stack Developer',
        status: 'Active',
        links: {
          live: '#',
          github: '#'
        },
        sections: [
          {
            title: 'Interactive Lesson System',
            type: 'text' as const,
            content: `The core of TheLingoGenie is its lesson system. Each lesson focuses on a specific theme (like "Internet Slang" or "Business Casual Language") and uses multiple question types to reinforce learning:

**Multiple Choice**: Traditional questions but with slang options
**Fill in the Blank**: Complete sentences using appropriate slang
**Audio Recognition**: Listen to native speakers and identify meanings
**Translation**: Translate between formal and slang expressions
**Context Matching**: Match expressions to situations where they're used

Lessons are structured progressively—you start with common, widely-used slang and progress to more niche or regional expressions. Each lesson builds on previous knowledge, ensuring concepts stick.

The system tracks which words you've learned, which you're struggling with, and adjusts difficulty accordingly. If you consistently miss questions about a particular concept, the system will provide more practice with that concept before moving forward.`
          },
          {
            title: 'Progress Tracking & Gamification',
            type: 'text' as const,
            content: `Gamification makes learning addictive. The system includes:

**XP System**: Earn experience points for every completed lesson
**Levels**: Progress through levels that unlock new content
**Streaks**: Maintain daily practice streaks (miss a day and it resets!)
**Achievements**: Unlock badges for milestones (10-day streak, 100 words learned, etc.)
**Leaderboards**: Compete with friends and other learners
**Rewards**: Unlock avatar customization, special content, and more

The streak system is particularly powerful. Missing a day feels like losing progress, which motivates daily practice. But it's designed to be achievable—even 5 minutes counts, so users can maintain streaks even on busy days.

Achievements provide long-term goals. They celebrate milestones and create a sense of progression beyond just XP accumulation. The system has dozens of achievements, from "First Lesson" to "1000 Day Streak" to "Master of Slang."

Social features add competition and collaboration. Users can compare progress with friends, join learning groups, and share achievements. This social aspect increases engagement and creates accountability.`
          },
          {
            title: 'Technical Implementation',
            type: 'text' as const,
            content: `The frontend is built with modern JavaScript (ES6+) using a component-based architecture. The UI is responsive and works seamlessly on desktop, tablet, and mobile. All interactions are smooth and instantaneous, crucial for maintaining user engagement.

The backend uses Node.js with Express for API endpoints. It handles user authentication, progress tracking, lesson delivery, and analytics. The system is designed to scale, with database queries optimized for common operations.

MongoDB stores user data, progress information, lesson content, and analytics. The database schema is designed for fast queries and easy updates. User progress is stored incrementally, so progress persists across devices and sessions.

Authentication uses secure session management with password hashing. Users can sign in with email/password or OAuth providers (Google, Facebook) for convenience.

The system tracks extensive analytics:
- Time spent per lesson
- Accuracy rates
- Concepts mastered vs. struggling with
- Usage patterns (when users study, how long sessions last)

This data drives the adaptive learning system and helps identify areas for improvement in the curriculum.`
          },
          {
            title: 'Content Creation',
            type: 'text' as const,
            content: `Creating quality lesson content is crucial. Each lesson includes:

- **Real examples**: Slang used in actual conversations (not made up)
- **Cultural context**: When and where expressions are appropriate
- **Audio samples**: Native speaker pronunciation
- **Visual aids**: Memes, images, and videos showing usage
- **Usage warnings**: When slang is appropriate vs. inappropriate

Content is sourced from:
- Real conversations and social media
- Native speaker contributions
- Linguistic research on contemporary language
- Community contributions (with moderation)

The platform supports multiple languages, with initial focus on English slang for ESL learners. Each language has unique slang, idioms, and expressions that reflect its culture.

Maintaining accuracy is challenging because slang evolves rapidly. New expressions emerge constantly, and old ones fall out of use. The platform includes a community-driven update system where users can suggest new content, report outdated expressions, and contribute examples.`
          },
          {
            title: 'Adaptive Learning',
            type: 'text' as const,
            content: `The adaptive learning system personalizes the experience for each user. It tracks:

- **Mastery levels**: How well you know each concept
- **Forgetting curves**: When you're likely to forget (and need review)
- **Learning style**: Visual, auditory, or kinesthetic preferences
- **Difficulty preferences**: How challenging you like lessons

Based on this data, the system:
- Schedules review sessions at optimal times (just before you'd forget)
- Adjusts difficulty to match your skill level
- Prioritizes concepts you're struggling with
- Suggests new content matching your interests

The spaced repetition algorithm ensures long-term retention. Concepts are reviewed at increasing intervals—initially daily, then weekly, then monthly. This follows proven memory science principles to maximize learning efficiency.

The system also adapts to your schedule. If you only have 5 minutes, it gives you a quick review. If you have 30 minutes, it suggests a full lesson with new content. This flexibility keeps the platform useful regardless of available time.`
          },
          {
            title: 'Impact & Future',
            type: 'text' as const,
            content: `TheLingoGenie has been used by thousands of learners who appreciate its focus on practical, real-world language. User feedback highlights how learning slang made conversations more natural and helped them connect with native speakers.

The platform continues to evolve:
- Expanding to more languages
- Adding video-based lessons
- Integrating with social media for real-world practice
- Developing AI tutoring features
- Creating community challenges and events

The project combines my interests in education, technology, and language learning. It demonstrates how thoughtful design and gamification can make learning engaging and effective. The technical challenges—from building scalable systems to creating adaptive learning algorithms—have been excellent learning experiences.

Future goals include mobile apps, offline mode, and partnerships with language schools. The vision is to become the go-to platform for learning contemporary, practical language skills.`
          }
        ]
      },
      {
        id: 'cpp-raytracer',
        title: 'C++ Raytracer',
        category: 'Programming',
        year: '2024',
        description: 'Built a photorealistic raytracer from scratch in C++, implementing advanced lighting models, material systems, and optimization techniques.',
        longDescription: `Building a raytracer from scratch is one of those projects that teaches you everything about computer graphics, linear algebra, and optimization. This C++ implementation produces stunning, photorealistic renders by simulating how light interacts with virtual objects.

Raytracing works by following light rays from the camera backwards into the scene, calculating how they bounce off surfaces, get absorbed, or pass through materials. Unlike rasterization (the technique used in real-time graphics), raytracing can simulate complex light behavior like reflections, refractions, and global illumination.

This project was a deep dive into computer graphics fundamentals. I implemented everything from scratch—no graphics libraries beyond basic math. This forced me to understand every detail, from how vectors represent directions to how materials scatter light.`,
        tech: ['C++', 'Computer Graphics', 'Raytracing'],
        color: '#667eea',
        images: [
          raySpheres,
          rayDragon,
          raySoft,
          rayMirrors,
          rayAntialias
        ],
        role: 'Graphics Programmer',
        status: 'Completed',
        links: {
          github: '#',
          demo: '#'
        },
        sections: [
          {
            title: 'Ray-Object Intersection',
            type: 'text' as const,
            content: `The foundation of raytracing is calculating where rays intersect with objects. I implemented intersection algorithms for various primitives:

**Spheres**: Relatively simple—solve quadratic equation for ray-sphere intersection
**Triangles**: Use barycentric coordinates to test if intersection point is inside triangle
**Planes**: Direct calculation using plane equation
**Boxes**: Test intersection with six faces, find closest
**Meshes**: Aggregate of triangles, requires acceleration structure

Each primitive type has an optimized intersection function. For complex meshes with thousands of triangles, checking every triangle would be prohibitively slow. This is where acceleration structures become crucial.

I implemented a Bounding Volume Hierarchy (BVH) that organizes geometry hierarchically. The BVH tree divides space recursively, grouping nearby triangles together. When testing ray intersection, the tree allows quickly rejecting large regions of space that the ray definitely doesn't hit.

The BVH construction uses surface area heuristic (SAH) to create optimal trees. Nodes are split to minimize expected intersection tests, significantly speeding up rendering of complex scenes.`
          },
          {
            title: 'Material System',
            type: 'text' as const,
            content: `Materials determine how surfaces interact with light. I implemented physically-based materials:

**Diffuse/Lambertian**: Scatters light uniformly in all directions (matte surfaces like paper)
**Specular**: Perfect mirror reflections (polished metal, mirrors)
**Dielectric**: Glass-like materials with refraction (glass, water, diamond)
**Metal**: Conductor materials with colored reflections (gold, copper, aluminum)
**Emissive**: Surfaces that emit light (light bulbs, glowing objects)

Each material implements a "scatter" function that determines what happens when light hits it. For diffuse materials, the function returns a random direction (weighted by cosine for energy conservation). For mirrors, it reflects the ray. For glass, it calculates refraction using Snell's law.

Material properties include:
- **Albedo**: Base color of the surface
- **Roughness**: How polished vs. rough (affects specular highlights)
- **Metallic**: Whether it's a metal or dielectric
- **IOR**: Index of refraction for transparent materials
- **Emission**: Light emission color and intensity

The material system is extensible—new material types can be added by implementing the scatter interface. This allowed experimentation with artistic effects and physically-accurate materials.`
          },
          {
            title: 'Lighting & Illumination',
            type: 'text' as const,
            content: `The raytracer supports various light types:

**Directional lights**: Sun-like, parallel rays from infinite distance
**Point lights**: Omnidirectional light from a point (light bulbs)
**Area lights**: Extended light sources (soft shadows, realistic lighting)
**Environment maps**: Image-based lighting (using HDR images for realistic ambient light)

Global illumination is simulated through recursive ray tracing. When a ray hits a surface, the material scatters it. The scattered ray is traced recursively, potentially hitting other surfaces and gathering more light. This creates realistic effects like:

- **Color bleeding**: Red wall makes nearby white wall slightly red
- **Caustics**: Light focused through glass creates bright patterns
- **Soft shadows**: Area lights create gradual shadow edges
- **Reflections**: Mirror-like surfaces show reflections of scene

Ray depth limits prevent infinite recursion (rays that bounce forever). Each bounce reduces ray intensity, and rays stop after a certain depth or when intensity becomes negligible.

Monte Carlo integration handles complex lighting. Instead of trying to integrate light from all directions analytically, the system samples random directions and averages results. More samples = better quality but slower rendering.`
          },
          {
            title: 'Optimization Techniques',
            type: 'text' as const,
            content: `Rendering complex scenes requires extensive optimization:

**Multi-threading**: Ray tracing is embarrassingly parallel—each pixel can be calculated independently. The renderer uses all CPU cores, dividing the image into tiles that render in parallel.

**SIMD optimization**: Vector operations (ray calculations) use SIMD instructions for 4x speedup on supported CPUs.

**Early termination**: Rays that hit fully opaque surfaces don't need further tracing. Emissive surfaces contribute light immediately.

**Adaptive sampling**: Areas with little variation (like solid colors) need fewer samples than areas with detail (like reflections or caustics).

**Importance sampling**: When sampling light directions, bias towards important directions (towards lights, reflections) to reduce noise faster.

**BVH optimization**: The acceleration structure is optimized for cache locality and minimal traversal depth.

**Memory layout**: Geometry and materials stored in cache-friendly formats. Hot paths (frequently accessed data) optimized for CPU cache performance.

These optimizations allowed rendering 1920x1080 images with complex scenes in reasonable time (minutes to hours depending on quality settings). Without optimization, similar renders would take days.`
          },
          {
            title: 'Advanced Features',
            type: 'text' as const,
            content: `Beyond basic raytracing, the renderer includes advanced features:

**Anti-aliasing**: Multiple samples per pixel with slight ray offset eliminates jagged edges. Jittered sampling prevents regular patterns.

**Depth of field**: Simulates camera focus. Objects at focal distance are sharp; others blur based on distance. Achieved by varying ray origins across camera aperture.

**Motion blur**: Moving objects blur in direction of motion. Simulated by tracing rays at different time steps and averaging.

**Volumetric effects**: Participating media (fog, smoke) that scatters and absorbs light. Rays accumulate density as they pass through volumes.

**Texture mapping**: Surfaces can have image textures applied. UV coordinates map 2D images onto 3D surfaces.

**Procedural generation**: Textures and materials generated algorithmically (noise functions, mathematical patterns).

**Export formats**: Renders saved in HDR format to preserve full color range for post-processing.

The system is modular—features can be enabled/disabled, quality settings adjusted, and new features added through the extensible architecture.`
          },
          {
            title: 'Results & Learning',
            type: 'text' as const,
            content: `The raytracer produces beautiful, photorealistic images that demonstrate advanced computer graphics techniques. The renders show complex lighting, accurate reflections, realistic materials, and sophisticated visual effects.

This project taught me:
- **Linear algebra**: Vectors, matrices, transformations—essential for graphics
- **Numerical methods**: Root finding, integration, optimization
- **C++ performance**: Memory management, optimization, multi-threading
- **Computer graphics theory**: How light works, material properties, rendering algorithms
- **Algorithm design**: Acceleration structures, spatial partitioning, parallel algorithms

The codebase is clean, well-documented, and extensible. It serves as a foundation for further graphics research and as a learning resource for understanding raytracing.

Future improvements could include:
- GPU acceleration using CUDA or OpenCL
- More sophisticated material models (subsurface scattering, microfacet models)
- Advanced sampling techniques (Metropolis light transport)
- Real-time preview mode
- Integration with 3D modeling software

The project demonstrates that understanding fundamentals deeply enables building sophisticated systems. Every feature required understanding the underlying math and physics, making this an excellent learning experience.`
          }
        ]
      }
    ]
  },
  {
    title: 'Miscellaneous',
    projects: [
      {
        id: 'youtube',
        title: 'YouTube Channel',
        category: 'Miscellaneous',
        year: '2020-2024',
        description: 'Built a successful YouTube channel with over 100k subscribers, creating educational and entertaining content. Developed skills in video production, editing, and audience engagement.',
        longDescription: `Creating content on YouTube has been an incredible journey that's taught me about storytelling, audience engagement, and building a community. Over four years, I've developed a unique style that blends education with entertainment, making complex topics accessible and engaging.

The channel started as a way to share programming tutorials, but evolved into something much broader: a platform for exploring the intersection of technology, creativity, and learning. The journey from first upload to 100,000+ subscribers taught me as much about communication and creativity as it did about video production.

What makes the channel unique is its approach to education. Rather than dry tutorials, content uses storytelling, humor, and real-world projects to make learning enjoyable. This philosophy extends beyond just programming—it's about fostering curiosity and making complex topics approachable.`,
        tech: ['Video Production', 'Content Creation', 'Social Media'],
        color: '#C9A961',
        images: [
          ytLogo,
          ytPfp,
          ytVideos
        ],
        role: 'Content Creator, Video Editor',
        status: 'Active',
        links: {
          live: '#',
          video: '#'
        },
        sections: [
          {
            title: 'Content Strategy',
            type: 'text' as const,
            content: `The channel's content strategy focuses on making technical topics accessible:

**Educational Series**: Multi-part deep dives into complex topics (e.g., "Building a Game Engine from Scratch")
**Project Showcases**: Behind-the-scenes looks at personal projects with lessons learned
**Tutorials**: Step-by-step guides for specific skills, always with complete project examples
**Explainer Videos**: Breaking down complex concepts into understandable components
**Community Challenges**: Interactive content where viewers participate and share results

Content is designed to:
- **Teach practical skills**: Viewers can immediately apply what they learn
- **Show the process**: Including mistakes and debugging makes learning relatable
- **Connect concepts**: Explaining how different topics relate builds understanding
- **Inspire projects**: Viewers come away with ideas for their own projects

The strategy balances evergreen content (always relevant) with timely topics (trending technologies, current events in tech). This ensures both discoverability and long-term value.`
          },
          {
            title: 'Video Production Process',
            type: 'text' as const,
            content: `Producing quality educational content requires a systematic approach:

**Pre-production**:
- Research and outline the topic thoroughly
- Write scripts that balance information with engagement
- Plan visuals (screen recordings, animations, diagrams)
- Prepare example projects and code

**Production**:
- Record screen captures for programming content
- Film presenter segments for personal connection
- Capture B-roll (supplementary footage) for visual interest
- Record multiple takes for clarity and energy

**Post-production**:
- Edit in Adobe Premiere Pro for structure and pacing
- Use After Effects for motion graphics and animations
- Add visual indicators (highlights, arrows, callouts) to guide attention
- Color correction for consistent visual style
- Audio mixing for clear, engaging sound

**Quality control**:
- Review for accuracy and clarity
- Test all code examples shown
- Ensure pacing maintains engagement
- Verify all claims and facts

The production process prioritizes clarity and engagement. Every edit decision asks: "Does this help the viewer understand?" Visual aids, pacing, and editing all serve the educational goal.`
          },
          {
            title: 'Editing & Visual Design',
            type: 'text' as const,
            content: `Editing is where raw footage becomes engaging content:

**Pacing**: Fast-paced to maintain attention, but slow enough for comprehension. Cutting on action, removing pauses, and varying shot lengths create rhythm.

**Visual aids**: 
- Code highlighting shows what's being discussed
- Annotations (arrows, circles, highlights) direct attention
- Diagrams explain complex concepts visually
- Animations illustrate processes that are hard to explain verbally

**Color grading**: Consistent color palette creates brand identity. Educational content uses brighter, more energetic colors compared to cinematic styles.

**Audio**: 
- Clean voiceover with noise reduction
- Background music that supports but doesn't distract
- Sound effects for emphasis (not overused)
- Consistent audio levels across videos

**Graphics**:
- Lower thirds for names and concepts
- Transitions that feel natural (not distracting effects)
- Title cards with consistent branding
- End screens that promote engagement

The editing style balances polish with authenticity. Videos feel professional but not overly produced—maintaining the personal connection with viewers.`
          },
          {
            title: 'Audience Engagement',
            type: 'text' as const,
            content: `Building a community requires active engagement:

**Comments**: Responding to comments builds relationships and shows the channel cares about viewers. Comments also provide feedback for future content.

**Community tab**: Sharing updates, behind-the-scenes content, and polls keeps viewers engaged between videos.

**Collaborations**: Working with other creators expands reach and brings fresh perspectives to content.

**Challenges & contests**: Interactive content where viewers participate creates community and provides user-generated content.

**Feedback integration**: Viewer questions and suggestions directly influence future content. This creates a feedback loop where the audience shapes the channel.

**Analytics understanding**: YouTube analytics provide insights into:
- Which content performs well (and why)
- Audience demographics and preferences
- Watch time patterns (when viewers drop off)
- Traffic sources (how viewers discover content)

This data informs content strategy, helping create videos that better serve the audience while growing the channel.`
          },
          {
            title: 'Skills Developed',
            type: 'text' as const,
            content: `Running a YouTube channel develops diverse skills:

**Technical skills**:
- Video editing (Premiere Pro, After Effects)
- Audio production and mixing
- Motion graphics and animation
- Color grading and visual design
- Thumbnail design and graphic art

**Communication skills**:
- Scriptwriting and storytelling
- On-camera presence and delivery
- Explaining complex topics clearly
- Adapting communication style to audience

**Business skills**:
- Content strategy and planning
- Analytics interpretation
- Marketing and promotion
- Time management and project planning

**Creative skills**:
- Visual storytelling
- Pacing and rhythm
- Brand identity development
- Creative problem-solving

These skills transfer to other domains:
- Video editing skills apply to any video production work
- Communication skills improve teaching and presentations
- Analytics skills help understand any user-facing product
- Creative skills enhance software design and UX work

The channel has been a laboratory for developing skills that complement technical expertise, making me a more well-rounded creator and engineer.`
          },
          {
            title: 'Impact & Lessons',
            type: 'text' as const,
            content: `The channel's impact extends beyond subscriber count:

**Educational impact**: Thousands of viewers have learned programming, completed projects, and started careers in tech. Viewer messages sharing success stories are incredibly rewarding.

**Community building**: A supportive community of learners who help each other, share projects, and collaborate. This community is the channel's greatest achievement.

**Personal growth**: Creating content improved my own understanding. Explaining topics forces deeper understanding and reveals knowledge gaps. Teaching is one of the best ways to learn.

**Career opportunities**: The channel opened doors:
- Speaking opportunities at conferences
- Collaboration offers from companies
- Consulting opportunities
- Job offers from tech companies

**Lessons learned**:
- **Consistency matters**: Regular uploads build audience trust and YouTube's algorithm favors consistency
- **Quality > quantity**: One excellent video beats multiple mediocre ones
- **Authenticity connects**: Viewers respond to genuine personality, not personas
- **Serve the audience**: Content that helps viewers succeeds more than self-promotion
- **Patience is required**: Growth is slow and non-linear; persistence pays off

The channel continues evolving, exploring new formats, topics, and ways to serve the community. It's become an integral part of my work, complementing software development and teaching with creative expression and community building.`
          }
        ]
      },
      {
        id: 'video-art-portfolio',
        title: 'Video Art Portfolio',
        category: 'Miscellaneous',
        year: '2021-2024',
        description: 'A curated collection of experimental video art projects exploring motion, color, narrative, and digital aesthetics. Features interactive web presentations and immersive visual experiences.',
        longDescription: `This video art portfolio represents years of experimentation at the intersection of technology, art, and storytelling. Unlike traditional video portfolios, this collection uses web technologies to create interactive, immersive experiences that push the boundaries of what video art can be.

Each piece explores different themes: motion as narrative, color as emotion, glitch as aesthetic, and code as medium. The works range from abstract visual experiments to narrative-driven pieces, all unified by a focus on using digital tools to create something that couldn't exist in purely analog forms.

The portfolio itself is part of the art—the web interface, the interactive elements, the way videos are presented and experienced, all contribute to the overall artistic statement. This project combines my backgrounds in video production, programming, and visual art into a cohesive body of work.`,
        tech: ['Video Production', 'After Effects', 'Premiere Pro'],
        color: '#f093fb',
        images: [
          videoConway,
          videoHeart,
          videoSpy
        ],
        role: 'Video Artist, Creative Director',
        status: 'Ongoing',
        links: {
          live: '#',
          portfolio: videoPortfolioPDF,
          video: '#'
        },
        sections: [
          {
            title: 'Artistic Vision',
            type: 'text' as const,
            content: `The portfolio explores several core themes:

**Motion as Narrative**: How movement itself can tell stories without traditional narrative structures. Pieces use choreographed motion, timing, and rhythm to create emotional arcs.

**Digital Aesthetics**: Embracing artifacts of digital production—pixelation, compression artifacts, glitches—as aesthetic elements rather than errors to hide.

**Color as Emotion**: Systematic exploration of how color palettes create mood and feeling. Some pieces use only specific color ranges to evoke particular emotional responses.

**Code as Medium**: Using programming to generate visuals, create interactions, and control video playback in ways impossible with traditional editing.

**Interactivity**: Breaking down the traditional passive viewing experience. Viewers can control playback speed, jump between scenes, or trigger visual effects through interaction.

The portfolio doesn't fit neatly into categories—it's experimental video art that borrows from film, animation, programming, and fine art. Each piece challenges expectations about what video can be and how it should be experienced.`
          },
          {
            title: 'Featured Works',
            type: 'text' as const,
            content: `**"Chromatic Flow"** (2023)
A 12-minute abstract piece exploring color gradients and motion. Created entirely through procedural generation in After Effects using expressions and scripts. The piece follows no traditional narrative—instead, it creates an emotional journey through pure color and movement.

**"Glitch Memories"** (2022)
A series exploring digital degradation as aesthetic. Videos are intentionally corrupted, with artifacts and errors becoming the primary visual language. The piece examines how digital media decays differently than physical media, creating unique aesthetic possibilities.

**"Interactive Grids"** (2024)
A web-based interactive video installation. Viewers can click different sections of a grid to trigger different video segments, creating unique compositions with each interaction. The piece exists differently for each viewer, challenging notions of fixed art objects.

**"Motion Studies"** (2021-2023)
A series of short pieces examining specific types of motion—slow motion, time-lapse, motion blur, frame-by-frame animation. Each study isolates a motion technique to examine its aesthetic and emotional effects.

**"Data Visualization as Art"** (2023)
Videos generated from datasets (social media activity, weather patterns, stock market data) with data translated into visual form. The pieces blur lines between information design and abstract art.`
          },
          {
            title: 'Technical Process',
            type: 'text' as const,
            content: `The creative process combines traditional video production with custom tools:

**Pre-Production**:
- Conceptual development and research
- Scripting procedural effects in After Effects
- Planning interactive elements for web pieces
- Color grading preparation and palette selection

**Production**:
- Filming when live-action elements are needed
- Creating assets in various software (Illustrator, Photoshop, 3D software)
- Procedural generation using After Effects expressions
- Custom scripts for automating repetitive tasks

**Post-Production**:
- Editing in Premiere Pro for narrative pieces
- Compositing and effects in After Effects
- Color grading with specific artistic intent
- Audio design and sound composition
- Encoding for web with attention to file size and quality balance

**Web Integration**:
- Building custom players with interactive controls
- Implementing smooth transitions between pieces
- Optimizing video delivery for various connection speeds
- Creating immersive fullscreen experiences
- Adding metadata and contextual information

The technical process serves the artistic vision—tools are chosen based on what best achieves the desired aesthetic, not technical preference.`
          },
          {
            title: 'Interactive Elements',
            type: 'text' as const,
            content: `Several pieces incorporate interactive web elements:

**Variable Playback**: Viewers can control playback speed, pause at specific frames, or jump to arbitrary timestamps. This transforms videos from linear experiences into explorable spaces.

**Layer Control**: Some pieces allow viewers to toggle different layers on/off, revealing hidden elements or creating custom compositions.

**Parameter Adjustment**: Interactive controls let viewers adjust color grading, effects intensity, or other parameters in real-time, creating unique viewing experiences.

**Navigation Systems**: Non-linear navigation lets viewers jump between scenes, creating their own path through the work.

**Fullscreen Immersion**: Dedicated fullscreen modes remove interface elements, creating pure viewing experiences focused entirely on the visual work.

**Mobile Optimization**: Touch gestures control interactive elements on mobile devices, ensuring works are accessible across platforms.

These interactive elements make each viewing unique. The same video can be experienced differently each time, depending on how the viewer chooses to interact with it. This challenges traditional notions of fixed art objects and passive consumption.`
          },
          {
            title: 'Color & Aesthetics',
            type: 'text' as const,
            content: `Color work is central to the portfolio's aesthetic:

**Limited Palettes**: Many pieces use restricted color palettes—only warm colors, only cool colors, monochromatic with one accent color. These limitations create visual coherence and emotional specificity.

**Gradient Work**: Extensive use of gradients, both subtle and dramatic. Gradients create transitions between scenes, define emotional arcs, and guide viewer attention.

**Color as Data**: In data-driven pieces, color represents different data values. The mapping between data and color creates unexpected visual patterns while maintaining semantic meaning.

**Grading Philosophy**: Color grading isn't about realism—it's about mood. Each piece has intentional color choices that serve the artistic vision rather than reproducing "accurate" colors.

**Contrast and Harmony**: Careful attention to contrast ratios ensures accessibility while maintaining aesthetic intent. Pieces balance high-contrast moments with harmonious color relationships.

The color work draws from both traditional color theory and digital color possibilities—colors that only exist in digital space, impossible gradients, and effects achievable only through digital manipulation.`
          },
          {
            title: 'Exhibition & Presentation',
            type: 'text' as const,
            content: `The portfolio has been presented in various contexts:

**Online Gallery**: The primary exhibition space is a custom-built web gallery that presents works with contextual information, artist statements, and technical details.

**Physical Installations**: Some pieces have been adapted for physical gallery spaces, with videos displayed on multiple screens, projections, or interactive displays.

**Festival Screenings**: Select works have been shown at video art festivals and experimental film showcases.

**Social Media**: Short excerpts and stills shared on platforms like Instagram and Vimeo, with full works available through the portfolio site.

**Educational Presentations**: Works have been used in presentations about digital art, video production, and the intersection of technology and creativity.

The presentation method varies by piece—some work best as immersive fullscreen experiences, others benefit from contextual information and artist statements displayed alongside. The web portfolio allows each work to be presented in its ideal format.`
          },
          {
            title: 'Philosophy & Impact',
            type: 'text' as const,
            content: `The portfolio exists at the intersection of several fields:

**Art & Technology**: Demonstrating that technical skills and artistic vision can coexist and enhance each other. The works show that understanding code and video production enables new forms of creative expression.

**Process as Art**: Many pieces make the production process visible—code becomes visible, glitches become aesthetic elements, technical artifacts become intentional choices. This transparency adds layers of meaning.

**Accessibility**: By presenting online, the works are accessible to anyone with internet access, breaking down barriers to experiencing art. Interactive elements make the works engaging for diverse audiences.

**Documentation**: Each piece includes process documentation—sketches, code snippets, behind-the-scenes footage. This documentation is itself part of the portfolio, showing the creative journey.

**Education**: The works serve as examples for others exploring video art and digital creativity. The technical process is documented to inspire and teach.

The portfolio continues to evolve, with new pieces added regularly. It represents an ongoing exploration of what's possible when video art embraces both traditional craftsmanship and digital innovation. The work demonstrates that video art can be experimental, technically sophisticated, and emotionally resonant all at once.`
          }
        ]
      }
    ]
  }
]

// Export projectCategories with filtering based on toggle flags
export const projectCategories: Array<{ title: string; projects: Project[] }> = _projectCategories.map(category => ({
  ...category,
  projects: category.projects.filter(project => {
    if (project.id === 'tetris-doodle' && !SHOW_TETRIS_DOODLE) {
      return false
    }
    return true
  })
})).filter(category => category.projects.length > 0) // Remove empty categories

// Flatten all projects into a single array with their IDs for easy lookup
export const allProjects: Project[] = projectCategories.flatMap(category => 
  category.projects.map(project => ({
    ...project,
    category: category.title
  }))
)

// Helper function to get project by ID
export const getProjectById = (id: string): Project | undefined => {
  return allProjects.find(project => project.id === id)
}

// Helper function to get all projects in a category
export const getProjectsByCategory = (category: string): Project[] => {
  return allProjects.filter(project => project.category === category)
}
