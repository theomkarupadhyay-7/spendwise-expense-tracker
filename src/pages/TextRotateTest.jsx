
import { TextRotate } from "../components/ui/text-rotate";

function TextRotateTest() {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        gap: "20px",
        fontSize: "200px",
        fontWeight: "700",
      }}
    >
      <div>Take control of your money.</div>

      <TextRotate
        texts={[
          "Smarter spending",
          "Better saving",
          "Financial awareness",
          "Your Money, in action",
        ]}
        rotationInterval={2500}
        staggerDuration={0.025}
        staggerFrom="last"
      />
    </div>
  );
}

export default TextRotateTest;
