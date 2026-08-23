import { type CSSProperties } from "react";
type Props = {
  value: number;
};

export default function ScrollProgress({ value }: Props) {
  return (
    <div style={styles.wrapper}>
      <div style={styles.circle}>
        <div
          style={{
            ...styles.fill,
            background: `conic-gradient(#ffffff ${value}%, rgba(255,255,255,0.1) 0%)`,
          }}
        />
        <span style={styles.text}>{Math.round(value)}%</span>
      </div>
    </div>
  );
}

const styles: Record<string, CSSProperties> = {
  wrapper: {
    position: "fixed",
    top: 20,
    right: 20,
    zIndex: 1000,
  },

  circle: {
    width: 70,
    height: 70,
    borderRadius: "50%",
    position: "relative",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    backdropFilter: "blur(20px)",
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.1)",
  },

  fill: {
    position: "absolute",
    inset: 0,
    borderRadius: "50%",
  },

  text: {
    position: "relative",
    color: "white",
    fontSize: "12px",
    fontWeight: 600,
  },
};