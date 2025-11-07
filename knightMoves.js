// Fonction pour trouver le chemin le plus court d'un cavalier sur un échiquier
function knightMoves(start, end) {
  // Les 8 déplacements possibles d'un cavalier
  const moves = [
    [2, 1],   // 2 droite, 1 haut
    [2, -1],  // 2 droite, 1 bas
    [-2, 1],  // 2 gauche, 1 haut
    [-2, -1], // 2 gauche, 1 bas
    [1, 2],   // 1 droite, 2 haut
    [1, -2],  // 1 droite, 2 bas
    [-1, 2],  // 1 gauche, 2 haut
    [-1, -2]  // 1 gauche, 2 bas
  ];

  // Fonction pour vérifier si une position est valide sur l'échiquier
  function isValidPosition(x, y) {
    return x >= 0 && x <= 7 && y >= 0 && y <= 7;
  }

  // Fonction pour convertir une position [x, y] en clé unique pour le suivi
  function positionKey(pos) {
    return `${pos[0]},${pos[1]}`;
  }

  // Si la position de départ est égale à la position d'arrivée
  if (start[0] === end[0] && start[1] === end[1]) {
    console.log(`You made it in 0 moves! Here's your path:`);
    console.log(`  [${start[0]},${start[1]}]`);
    return [start];
  }

  // File d'attente pour le BFS : chaque élément contient [position, chemin parcouru]
  const queue = [[start, [start]]];
  
  // Set pour suivre les positions visitées
  const visited = new Set();
  visited.add(positionKey(start));

  // Algorithme BFS
  while (queue.length > 0) {
    const [currentPos, path] = queue.shift();
    const [x, y] = currentPos;

    // Pour chaque mouvement possible du cavalier
    for (const [dx, dy] of moves) {
      const newX = x + dx;
      const newY = y + dy;
      const newPos = [newX, newY];
      const newPosKey = positionKey(newPos);

      // Si la nouvelle position est valide et non visitée
      if (isValidPosition(newX, newY) && !visited.has(newPosKey)) {
        const newPath = [...path, newPos];

        // Si on a atteint la destination
        if (newX === end[0] && newY === end[1]) {
          // Affichage du résultat
          console.log(`You made it in ${newPath.length - 1} moves! Here's your path:`);
          newPath.forEach(pos => {
            console.log(`  [${pos[0]},${pos[1]}]`);
          });
          return newPath;
        }

        // Sinon, ajouter à la file d'attente et marquer comme visité
        queue.push([newPos, newPath]);
        visited.add(newPosKey);
      }
    }
  }

  // Théoriquement, on ne devrait jamais arriver ici car tous les points sont accessibles
  return null;
}

// Tests avec les exemples fournis
console.log('\n=== Test 1: knightMoves([0,0],[1,2]) ===');
knightMoves([0, 0], [1, 2]);

console.log('\n=== Test 2: knightMoves([0,0],[3,3]) ===');
knightMoves([0, 0], [3, 3]);

console.log('\n=== Test 3: knightMoves([3,3],[0,0]) ===');
knightMoves([3, 3], [0, 0]);

console.log('\n=== Test 4: knightMoves([0,0],[7,7]) ===');
knightMoves([0, 0], [7, 7]);

console.log('\n=== Test 5: knightMoves([3,3],[4,3]) ===');
knightMoves([3, 3], [4, 3]);

// Exporter la fonction pour une utilisation externe
module.exports = knightMoves;
