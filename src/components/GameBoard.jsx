import React, { useRef, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Stars, RoundedBox } from '@react-three/drei';
import './GameBoard.css';

const BOX_SIZE = 1;
const GAP = 0.1;

const SnakeSegment = ({ position, isHead }) => {
  return (
    <RoundedBox
      args={[BOX_SIZE, BOX_SIZE, BOX_SIZE]}
      radius={0.1}
      smoothness={4}
      position={[position.x * (BOX_SIZE + GAP), 0.5, position.y * (BOX_SIZE + GAP)]}
    >
      <meshStandardMaterial color={isHead ? "#4CAF50" : "#81C784"} />
    </RoundedBox>
  );
};

const Food = ({ position }) => {
  const mesh = useRef();
  
  useFrame((state) => {
    if (mesh.current) {
      mesh.current.rotation.y += 0.02;
      mesh.current.position.y = 0.5 + Math.sin(state.clock.elapsedTime * 2) * 0.1;
    }
  });

  return (
    <mesh
      ref={mesh}
      position={[position.x * (BOX_SIZE + GAP), 0.5, position.y * (BOX_SIZE + GAP)]}
    >
      <sphereGeometry args={[0.4, 32, 32]} />
      <meshStandardMaterial color="#FF5252" emissive="#FF0000" emissiveIntensity={0.2} />
    </mesh>
  );
};

const Board = ({ gridSize }) => {
  const boardSize = gridSize * (BOX_SIZE + GAP);
  
  return (
    <group>
      {/* Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[boardSize / 2 - 0.5, 0, boardSize / 2 - 0.5]}>
        <planeGeometry args={[boardSize, boardSize]} />
        <meshStandardMaterial color="#2a2a2a" />
      </mesh>
      {/* Grid Helper */}
      <gridHelper 
        args={[boardSize, gridSize, 0x444444, 0x222222]} 
        position={[boardSize / 2 - 0.5, 0.01, boardSize / 2 - 0.5]} 
      />
    </group>
  );
};

const GameBoard = ({ snake, food, gridSize }) => {
  // Calculate center of board for camera target
  const center = (gridSize * (BOX_SIZE + GAP)) / 2;

  return (
    <div className="game-board-container">
      <Canvas
        shadows
        camera={{ position: [center, 30, center + 30], fov: 50 }}
      >
        <color attach="background" args={['#111']} />
        <ambientLight intensity={0.5} />
        <pointLight position={[center, 10, center]} intensity={1} castShadow />
        <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
        
        <Board gridSize={gridSize} />
        
        {snake.map((segment, index) => (
          <SnakeSegment 
            key={`${segment.x}-${segment.y}-${index}`} 
            position={segment} 
            isHead={index === 0} 
          />
        ))}
        
        <Food position={food} />
        
        <OrbitControls target={[center, 0, center]} />
      </Canvas>
    </div>
  );
};

export default GameBoard;
