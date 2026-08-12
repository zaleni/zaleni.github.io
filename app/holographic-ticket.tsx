"use client";

import type { PointerEvent, ReactNode } from "react";
import { useEffect, useRef } from "react";

type HolographicTicketProps = {
  children: ReactNode;
  className: string;
  label: string;
};

type DragState = {
  pointerId: number;
  startX: number;
  startY: number;
};

type PointerPosition = {
  x: number;
  y: number;
};

type PendingPointer = {
  ticket: HTMLElement;
  clientX: number;
  clientY: number;
  pointerId: number;
};

const HOVER_SHIFT_X = 0.4;
const HOVER_SHIFT_Y = 0.3;
const HOVER_ROTATE_X = 2;
const HOVER_ROTATE_Y = 2;
const DRAG_LIMIT = 24;
const DRAG_SHIFT_X = 0.25;
const DRAG_SHIFT_Y = 0.2;
const DRAG_ROTATE_X = 3.5;
const DRAG_ROTATE_Y = 4.5;

const clamp = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), max);

function setHologramPosition(
  ticket: HTMLElement,
  clientX: number,
  clientY: number,
): PointerPosition {
  const rect = ticket.getBoundingClientRect();
  const x = clamp((clientX - rect.left) / rect.width, 0, 1);
  const y = clamp((clientY - rect.top) / rect.height, 0, 1);

  ticket.style.setProperty("--ticket-spectrum-x", `${92 - x * 84}%`);
  ticket.style.setProperty("--ticket-spectrum-y", `${90 - y * 80}%`);

  return { x, y };
}

function setHoverTransform(ticket: HTMLElement, position: PointerPosition) {
  const signedX = position.x * 2 - 1;
  const signedY = position.y * 2 - 1;

  ticket.style.setProperty("--ticket-shift-x", `${signedX * HOVER_SHIFT_X}px`);
  ticket.style.setProperty("--ticket-shift-y", `${signedY * HOVER_SHIFT_Y}px`);
  ticket.style.setProperty("--ticket-rotate-x", `${signedY * -HOVER_ROTATE_X}deg`);
  ticket.style.setProperty("--ticket-rotate-y", `${signedX * HOVER_ROTATE_Y}deg`);
}

function resetTicket(ticket: HTMLElement, resetHologram = true) {
  ticket.dataset.dragging = "false";
  ticket.style.setProperty("--ticket-shift-x", "0px");
  ticket.style.setProperty("--ticket-shift-y", "0px");
  ticket.style.setProperty("--ticket-rotate-x", "0deg");
  ticket.style.setProperty("--ticket-rotate-y", "0deg");

  if (resetHologram) {
    ticket.style.setProperty("--ticket-spectrum-x", "38%");
    ticket.style.setProperty("--ticket-spectrum-y", "48%");
  }
}

export default function HolographicTicket({
  children,
  className,
  label,
}: HolographicTicketProps) {
  const dragState = useRef<DragState | null>(null);
  const motionPreference = useRef<MediaQueryList | null>(null);
  const pendingPointer = useRef<PendingPointer | null>(null);
  const pointerFrame = useRef<number | null>(null);

  const prefersReducedMotion = () => {
    motionPreference.current ??= window.matchMedia("(prefers-reduced-motion: reduce)");
    return motionPreference.current.matches;
  };

  const cancelPendingPointer = () => {
    pendingPointer.current = null;
    if (pointerFrame.current !== null) {
      window.cancelAnimationFrame(pointerFrame.current);
      pointerFrame.current = null;
    }
  };

  useEffect(() => () => {
    pendingPointer.current = null;
    if (pointerFrame.current !== null) {
      window.cancelAnimationFrame(pointerFrame.current);
    }
  }, []);

  const handlePointerDown = (event: PointerEvent<HTMLElement>) => {
    const target = event.target as Element;
    if (!target.closest(".hybrid-card-code")) return;
    if (event.pointerType === "mouse" && event.button !== 0) return;
    if (dragState.current || prefersReducedMotion()) return;

    event.preventDefault();
    cancelPendingPointer();
    dragState.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
    };
    event.currentTarget.dataset.dragging = "true";
    event.currentTarget.setPointerCapture(event.pointerId);
    setHologramPosition(event.currentTarget, event.clientX, event.clientY);
  };

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    const ticket = event.currentTarget;
    const drag = dragState.current;
    if (prefersReducedMotion()) return;
    if (!drag && event.pointerType !== "mouse") return;
    if (drag && drag.pointerId !== event.pointerId) return;
    if (drag) event.preventDefault();

    pendingPointer.current = {
      ticket,
      clientX: event.clientX,
      clientY: event.clientY,
      pointerId: event.pointerId,
    };
    if (pointerFrame.current !== null) return;

    pointerFrame.current = window.requestAnimationFrame(() => {
      pointerFrame.current = null;
      const pointer = pendingPointer.current;
      pendingPointer.current = null;
      if (!pointer) return;

      const activeDrag = dragState.current;
      if (activeDrag && activeDrag.pointerId !== pointer.pointerId) return;

      const pointerPosition = setHologramPosition(
        pointer.ticket,
        pointer.clientX,
        pointer.clientY,
      );
      if (!activeDrag) {
        setHoverTransform(pointer.ticket, pointerPosition);
        return;
      }

      const deltaX = clamp(pointer.clientX - activeDrag.startX, -DRAG_LIMIT, DRAG_LIMIT);
      const deltaY = clamp(pointer.clientY - activeDrag.startY, -DRAG_LIMIT, DRAG_LIMIT);
      const normalizedX = deltaX / DRAG_LIMIT;
      const normalizedY = deltaY / DRAG_LIMIT;

      pointer.ticket.style.setProperty("--ticket-shift-x", `${deltaX * DRAG_SHIFT_X}px`);
      pointer.ticket.style.setProperty("--ticket-shift-y", `${deltaY * DRAG_SHIFT_Y}px`);
      pointer.ticket.style.setProperty("--ticket-rotate-x", `${normalizedY * -DRAG_ROTATE_X}deg`);
      pointer.ticket.style.setProperty("--ticket-rotate-y", `${normalizedX * DRAG_ROTATE_Y}deg`);
    });
  };

  const finishDrag = (event: PointerEvent<HTMLElement>, resetHologram = false) => {
    const drag = dragState.current;
    if (!drag || drag.pointerId !== event.pointerId) return;

    cancelPendingPointer();
    dragState.current = null;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    resetTicket(event.currentTarget, resetHologram);
  };

  return (
    <section
      className={className}
      aria-label={label}
      data-dragging="false"
      data-holographic-ticket="true"
      onLostPointerCapture={(event) => {
        if (dragState.current?.pointerId === event.pointerId) {
          cancelPendingPointer();
          dragState.current = null;
          resetTicket(event.currentTarget);
        }
      }}
      onPointerCancel={(event) => finishDrag(event, true)}
      onPointerDown={handlePointerDown}
      onPointerLeave={(event) => {
        if (!dragState.current) {
          cancelPendingPointer();
          resetTicket(event.currentTarget);
        }
      }}
      onPointerMove={handlePointerMove}
      onPointerUp={(event) => finishDrag(event)}
    >
      <span className="hybrid-ticket-foil" aria-hidden="true" />
      <span className="hybrid-ticket-notch hybrid-ticket-notch-left" aria-hidden="true" />
      <span className="hybrid-ticket-notch hybrid-ticket-notch-right" aria-hidden="true" />
      <span className="hybrid-ticket-hole-outline" aria-hidden="true" />
      {children}
    </section>
  );
}
