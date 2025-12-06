let lastVisualizationData = null;

export function saveVisualization(data) {
  lastVisualizationData = data;
}

export function getVisualization() {
  return lastVisualizationData;
}
