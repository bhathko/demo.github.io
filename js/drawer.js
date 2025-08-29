import { load } from "opentype.js";
import rough from "roughjs";
import { normalizePath, splitPath } from "svg-path-commander";

async function make() {
  const font = await load("fonts/Sen-SemiBold.ttf");
  const homeTitlePath = font.getPath("Learning Hub", 0, 100, 96);

  const homeTitleCanvas = rough.canvas(document.getElementById("home-title"));
  homeTitleCanvas.path(homeTitlePath.toPathData(), {
    fill: "#fff875",
    fillStyle: "zigzag",
    stroke: "black",
    strokeWidth: 1,
    roughness: 0.5,
  });

  const homeSubTitlePath = font.getPath("By Hunter", 0, 100, 48);
  const homeSubTitleCanvas = rough.canvas(
    document.getElementById("home-subtitle")
  );
  homeSubTitleCanvas.path(homeSubTitlePath.toPathData(), {
    fill: "#fff875",
    fillStyle: "zigzag",
    stroke: "black",
    strokeWidth: 1,
    roughness: 0.5,
  });

  const stateOfJSTitlePath = font.getPath("State of JS", 0, 100, 72);
  const stateOfJSTitleCanvas = rough.canvas(
    document.getElementById("stateofjs-title")
  );
  stateOfJSTitleCanvas.path(stateOfJSTitlePath.toPathData(), {
    fill: "#63b09e",
    fillStyle: "zigzag",
    stroke: "black",
    strokeWidth: 1,
    roughness: 0.5,
  });

  const stateOfJSChartTitlePath = font.getPath("Usage Statistics", 0, 100, 72);
  const stateOfJSChartTitleCanvas = rough.canvas(
    document.getElementById("stateofjs-chart-title")
  );
  stateOfJSChartTitleCanvas.path(stateOfJSChartTitlePath.toPathData(), {
    fill: "#63b09e",
    fillStyle: "zigzag",
    stroke: "black",
    strokeWidth: 1,
    roughness: 1.5,
  });

  const stateOFJSChartCanvas = rough.canvas(
    document.getElementById("stateofjs-chart")
  );

  stateOFJSChartCanvas.rectangle(5, 5, 795, 395, {
    fill: "white",
    stroke: "black",
    strokeWidth: 2,
    roughness: 3,
  });

  stateOFJSChartCanvas.line(50, 50, 50, 350, {
    stroke: "black",
    strokeWidth: 1,
    roughness: 3,
  });

  stateOFJSChartCanvas.line(50, 350, 750, 350, {
    stroke: "black",
    strokeWidth: 1,
    roughness: 3,
  });

  stateOFJSChartCanvas.rectangle(50, 80, 400, 60, {
    fill: "#f94144",
    fillStyle: "zigzag",
    stroke: "black",
    strokeWidth: 2,
    roughness: 3,
  });

  stateOFJSChartCanvas.rectangle(50, 170, 700, 60, {
    fill: "#3ca4eaff",
    fillStyle: "zigzag",
    stroke: "black",
    strokeWidth: 2,
    roughness: 1,
  });

  stateOFJSChartCanvas.rectangle(50, 260, 400, 60, {
    fill: "#f9c74f",
    fillStyle: "zigzag",
    stroke: "black",
    strokeWidth: 2,
    roughness: 1,
  });

  const geminiTitlePath = font.getPath("Gemini Ai Assistant", 0, 100, 72);
  const geminiTitleCanvas = rough.canvas(
    document.getElementById("gemini-title")
  );
  geminiTitleCanvas.path(geminiTitlePath.toPathData(), {
    fill: "#55aaf4ff",
    fillStyle: "zigzag",
    stroke: "black",
    strokeWidth: 1,
    roughness: 0.5,
  });

  const aiRankTitlePath = font.getPath("Top AI Rank", 0, 100, 72);
  const aiRankTitleCanvas = rough.canvas(
    document.getElementById("ai-rank-title")
  );
  aiRankTitleCanvas.path(aiRankTitlePath.toPathData(), {
    fill: "#dbaeff",
    fillStyle: "zigzag",
    stroke: "black",
    strokeWidth: 1,
    roughness: 0.5,
  });

  const interactTitlePath = font.getPath("Interact Tool", 0, 100, 72);
  const interactTitleCanvas = rough.canvas(
    document.getElementById("interact-title")
  );
  interactTitleCanvas.path(interactTitlePath.toPathData(), {
    fill: "#55aaf4ff",
    fillStyle: "zigzag",
    stroke: "black",
    strokeWidth: 1,
    roughness: 0.5,
  });

  const interactToolTitlePath = font.getPath("Current Date Time", 0, 100, 72);
  const interactToolTitleCanvas = rough.canvas(
    document.getElementById("interact-tool-title")
  );
  interactToolTitleCanvas.path(interactToolTitlePath.toPathData(), {
    fill: "#43d08e",
    fillStyle: "zigzag",
    stroke: "black",
    strokeWidth: 1,
    roughness: 0.5,
  });

  const endTitlePath = font.getPath("The End!", 0, 100, 96);
  const endTitleCanvas = rough.canvas(document.getElementById("end-title"));
  endTitleCanvas.path(endTitlePath.toPathData(), {
    fill: "#fff875",
    fillStyle: "zigzag",
    stroke: "black",
    strokeWidth: 1,
    roughness: 0.5,
  });

  setInterval(() => {
    const now = new Date();

    let hours = now.getHours();
    hours = hours < 10 ? `0${hours}` : hours;
    let minutes = now.getMinutes();
    minutes = minutes < 10 ? `0${minutes}` : minutes;
    let seconds = now.getSeconds();
    seconds = seconds < 10 ? `0${seconds}` : seconds;

    const timeString = `${hours}:${minutes}:${seconds}`;
    const dateString = now.toLocaleDateString();

    const interactToolDatePath = font.getPath(dateString, 0, 100, 48);
    const interactToolClockPath = font.getPath(timeString, 0, 100, 48);

    const clockCtx = document
      .getElementById("interact-tool-clock")
      .getContext("2d");
    const dateCtx = document
      .getElementById("interact-tool-date")
      .getContext("2d");
    dateCtx.clearRect(0, 0, dateCtx.canvas.width, dateCtx.canvas.height);
    clockCtx.clearRect(0, 0, clockCtx.canvas.width, clockCtx.canvas.height);

    const interactToolClockCanvas = rough.canvas(
      document.getElementById("interact-tool-clock")
    );

    const interactToolDateCanvas = rough.canvas(
      document.getElementById("interact-tool-date")
    );

    interactToolClockCanvas.path(interactToolClockPath.toPathData(), {
      fill: "#55aaf4ff",
      fillStyle: "zigzag",
      stroke: "black",
      strokeWidth: 1,
      roughness: 0.5,
    });

    interactToolDateCanvas.path(interactToolDatePath.toPathData(), {
      fill: "#d34617",
      fillStyle: "zigzag",
      stroke: "black",
      strokeWidth: 2,
      roughness: 1,
    });
  }, 1000);
}

make();

async function processSVG(filePath) {
  try {
    // 1. Load the SVG file from the server
    const response = await fetch(filePath);
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }
    const svgText = await response.text();

    // 2. Parse the SVG string to a document
    const parser = new DOMParser();
    const svgDoc = parser.parseFromString(svgText, "image/svg+xml");

    const pathElements = svgDoc.querySelectorAll("path");

    const combinedD = Array.from(pathElements)
      .map((path) => path.getAttribute("d"))
      .join(" "); // Use a space to separate the paths

    return combinedD;
  } catch (error) {
    console.error("Error:", error);
  }
}
