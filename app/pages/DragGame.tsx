"use client";
import React, { useState, useEffect } from "react";
import { DndProvider, useDrag, useDrop } from "react-dnd";
import { TouchBackend } from "react-dnd-touch-backend"; // Mobile-friendly backend
import Typewriter from "../components/Typewriter";
import { HTML5Backend } from "react-dnd-html5-backend";
import { useRouter } from "next/navigation";

type Piece = {
  id: number;
  img: string;
  correctIndex: number;
};

const piecesData: Piece[] = [
  { id: 1, img: "/pics/kothi_1.jpg", correctIndex: 0 },
  { id: 2, img: "/pics/kothi_2.jpg", correctIndex: 1 },
  { id: 3, img: "/pics/kothi_3.jpg", correctIndex: 2 },
  { id: 4, img: "/pics/kothi_4.jpg", correctIndex: 3 },
];

type DragItem = {
  piece: Piece;
  from: "grid" | "pool";
  index: number;
};

const DraggableImage: React.FC<{
  piece: Piece;
  from: "grid" | "pool";
  index?: number;
}> = ({ piece, from, index = 0 }) => {
  const [{ isDragging }, drag] = useDrag<
    DragItem,
    void,
    { isDragging: boolean }
  >(() => ({
    type: "piece",
    item: { piece, from, index },
    collect: (monitor) => ({
      isDragging: !!monitor.isDragging(),
    }),
  }));

  return (
    <img
      ref={drag as unknown as React.Ref<HTMLImageElement>}
      src={piece.img}
      alt={`piece-${piece.id}`}
      className={`w-20 h-20 md:w-32 md:h-32 cursor-grab select-none transition-transform duration-200 ${
        isDragging ? "opacity-50 scale-105" : ""
      }`}
    />
  );
};

const isTouchDevice = () => {
  if (typeof window === "undefined") return false;
  return "ontouchstart" in window || navigator.maxTouchPoints > 0;
};

const DroppableSlot: React.FC<{
  slotIndex: number;
  slotPiece: Piece | null;
  onDrop: (item: DragItem) => void;
}> = ({ slotIndex, slotPiece, onDrop }) => {
  const [, drop] = useDrop<DragItem, void, unknown>({
    accept: "piece",
    drop: (item) => onDrop(item),
  });

  return (
    <div
      ref={drop as unknown as React.Ref<HTMLDivElement>}
      className="w-20 h-20 md:w-32 md:h-32 border-2 border-gray-400 flex items-center justify-center"
    >
      {slotPiece && (
        <DraggableImage piece={slotPiece} from="grid" index={slotIndex} />
      )}
    </div>
  );
};

const shuffleArray = <T,>(array: T[]): T[] => {
  const newArr = [...array];
  for (let i = newArr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArr[i], newArr[j]] = [newArr[j], newArr[i]];
  }
  return newArr;
};

const DragGame: React.FC = () => {
  const [slots, setSlots] = useState<(Piece | null)[]>([
    null,
    null,
    null,
    null,
  ]);
  const [pool, setPool] = useState<Piece[]>(piecesData);
  const [completed, setCompleted] = useState(false);
  const [mounted, setMounted] = useState(false);

  const router = useRouter();

  useEffect(() => {
    setPool(shuffleArray(piecesData));
    setMounted(true);
  }, []);

  useEffect(() => {
    if (completed) {
      const timeout = setTimeout(() => {
        router.push("/main-content"); // replace with your route
      }, 5500);
      return () => clearTimeout(timeout);
    }
  }, [completed, router]);

  if (!mounted) return null;

  const handleDrop = (slotIndex: number) => (item: DragItem) => {
    const newSlots = [...slots];
    const newPool = [...pool];

    if (item.from === "pool") {
      const poolIndex = newPool.findIndex((p) => p.id === item.piece.id);
      if (poolIndex !== -1) newPool.splice(poolIndex, 1);
    } else {
      newSlots[item.index] = null;
    }

    if (newSlots[slotIndex]) newPool.push(newSlots[slotIndex]!);

    newSlots[slotIndex] = item.piece;

    setSlots(newSlots);
    setPool(newPool);

    const done = newSlots.every((p, i) => p && p.correctIndex === i);
    if (done) setCompleted(true);
  };

  const numFlowers = 50;

  return (
    <DndProvider
      backend={isTouchDevice() ? TouchBackend : HTML5Backend}
      options={isTouchDevice() ? { enableMouseEvents: true } : undefined}
    >
      {" "}
      <div className="relative h-[100svh] flex flex-col items-center justify-center bg-black px-4 overflow-hidden">
        {!completed ? (
          <>
            <h1 className="text-white text-2xl md:text-3xl font-bold text-center font-sans mb-6">
              <Typewriter
                texts={["Complete your image to continue 😉"]}
                typingSpeed={90}
                deletingSpeed={90}
                pauseBetween={1000}
                loop={true}
                cursor={true}
              />
            </h1>

            <div className="grid grid-cols-2 gap-4 mb-6 justify-items-center">
              {slots.map((slotPiece, idx) => (
                <DroppableSlot
                  key={idx}
                  slotIndex={idx}
                  slotPiece={slotPiece}
                  onDrop={handleDrop(idx)}
                />
              ))}
            </div>

            <div className="flex flex-wrap gap-4 justify-center">
              {pool.map((piece) => (
                <DraggableImage
                  key={piece.id}
                  piece={piece}
                  from="pool"
                  index={0}
                />
              ))}
            </div>
          </>
        ) : (
          <div>
            <h1 className="text-white text-3xl md:text-4xl font-sans font-bold text-center animate-fadeIn animate-textFadeOut mb-8">
              🎉 Puzzle Completed! Onto next thing! 💌
            </h1>
          </div>
        )}

        <style jsx>{`
          @keyframes fadeIn {
            from {
              opacity: 0;
              transform: translateY(20px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          @keyframes textFadeOut {
            0% {
              opacity: 1;
            }
            100% {
              opacity: 0;
            }
          }

          .animate-fadeIn {
            animation: fadeIn 1s ease forwards;
          }

          .animate-textFadeOut {
            animation: textFadeOut 5s ease forwards;
            animation-delay: 0.5s;
          }

          @keyframes flyOutSlow {
            0% {
              transform: rotate(var(--angle)) translate(0px) rotate(0deg);
              opacity: 1;
            }
            100% {
              transform: rotate(var(--angle)) translate(var(--distance))
                rotate(var(--angle));
              opacity: 0;
            }
          }

          .animate-flySlow {
            animation: flyOutSlow 3s forwards cubic-bezier(0.25, 1, 0.5, 1);
          }
        `}</style>
      </div>
    </DndProvider>
  );
};

export default DragGame;
