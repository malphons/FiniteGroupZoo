/**
 * Sub-repo registry - the single source of truth for all family links
 */
export const FAMILIES = [
  {
    id: 'cyclic',
    name: 'Cyclic Groups',
    symbol: 'Z_p',
    url: 'https://malphons.github.io/PrimeSymmetries',
    color: '#4ECDC4',
    description: 'Rotations of regular polygons and modular arithmetic over prime fields',
    longDescription: 'The simplest infinite family of finite simple groups. Each cyclic group of prime order p can be visualized as the rotational symmetries of a regular p-gon, or as clock arithmetic modulo p.',
    keywords: ['cyclic', 'prime', 'Zp', 'rotation', 'modular', 'abelian', 'clock', 'polygon'],
    examples: ['Z_2', 'Z_3', 'Z_5', 'Z_7', 'Z_11', 'Z_13', 'Z_17', 'Z_19', 'Z_23'],
    orderFormula: 'p (prime)',
    vizType: 'polygon',
    icon: 'polygon'
  },
  {
    id: 'alternating',
    name: 'Alternating Groups',
    symbol: 'A_n',
    url: 'https://malphons.github.io/EvenPermutations',
    color: '#FF6B6B',
    description: 'Even permutations and symmetries of polyhedra',
    longDescription: 'The group of even permutations on n elements. For small n, these correspond to rotational symmetries of Platonic solids — most famously, A_5 is the rotation group of the icosahedron.',
    keywords: ['alternating', 'permutation', 'An', 'icosahedron', 'even', 'symmetric', 'polyhedra', 'platonic'],
    examples: ['A_5', 'A_6', 'A_7', 'A_8', 'A_9', 'A_10'],
    orderFormula: 'n!/2',
    vizType: 'permutation',
    icon: 'icosahedron'
  },
  {
    id: 'classical',
    name: 'Classical Lie Type',
    symbol: 'PSL_n(q)',
    url: 'https://malphons.github.io/ProjectiveGeometries',
    color: '#A78BFA',
    description: 'Projective geometries and matrix groups over finite fields',
    longDescription: 'Groups arising from classical matrix groups over finite fields: projective special linear, symplectic, orthogonal, and unitary groups. They act on finite projective spaces and preserve geometric structures.',
    keywords: ['PSL', 'classical', 'Lie', 'projective', 'linear', 'symplectic', 'orthogonal', 'unitary', 'Fano', 'matrix', 'finite field', 'Dynkin'],
    examples: ['PSL(2,7)', 'PSL(2,11)', 'PSL(3,2)', 'PSp(4,3)', 'PSU(3,3)'],
    orderFormula: 'Varies by family and field size',
    vizType: 'geometry',
    icon: 'fano'
  },
  {
    id: 'exceptional',
    name: 'Exceptional Lie Type',
    symbol: 'G_2, F_4, E_{6,7,8}',
    url: 'https://malphons.github.io/RootSystemAtlas',
    color: '#FBBF24',
    description: 'Root systems and Dynkin diagrams of exceptional types',
    longDescription: 'The five exceptional families of simple Lie type groups, classified by their Dynkin diagrams: G_2, F_4, E_6, E_7, and E_8. Their root systems produce some of the most beautiful structures in mathematics.',
    keywords: ['exceptional', 'root system', 'Dynkin', 'E8', 'E7', 'E6', 'F4', 'G2', 'Weyl', 'Coxeter', 'Lie'],
    examples: ['G_2(q)', 'F_4(q)', 'E_6(q)', 'E_7(q)', 'E_8(q)'],
    orderFormula: 'Varies by type and field size',
    vizType: 'roots',
    icon: 'e8'
  },
  {
    id: 'twisted',
    name: 'Twisted Groups',
    symbol: '^nX_m(q)',
    url: 'https://malphons.github.io/FoldedDiagrams',
    color: '#34D399',
    description: 'Diagram foldings and field automorphisms',
    longDescription: 'Groups obtained by "twisting" classical or exceptional Lie type groups via diagram automorphisms and field automorphisms. This folding process transforms one Dynkin diagram into another.',
    keywords: ['twisted', 'Suzuki', 'Ree', 'triality', 'folding', 'automorphism', 'diagram', 'Steinberg'],
    examples: ['^2A_n', '^2D_n', '^3D_4', '^2E_6', '^2B_2 (Suzuki)', '^2G_2 (Ree)', '^2F_4 (Ree)'],
    orderFormula: 'Varies by twist type and field size',
    vizType: 'folding',
    icon: 'fold'
  },
  {
    id: 'sporadic',
    name: 'Sporadic Groups',
    symbol: 'M, Co, Fi, ...',
    url: 'https://malphons.github.io/SporadicStructures',
    color: '#F472B6',
    description: 'The 26 exceptional finite simple groups and moonshine',
    longDescription: 'The 26 sporadic groups that do not fit into any infinite family. They include the Mathieu groups (acting on Steiner systems), Conway groups (from the Leech lattice), and the Monster — connected to modular forms via monstrous moonshine.',
    keywords: ['sporadic', 'Mathieu', 'Conway', 'Monster', 'moonshine', 'Leech', 'Golay', 'Steiner', 'Baby Monster', 'Fischer', 'pariah'],
    examples: ['M_11', 'M_12', 'M_24', 'Co_1', 'Co_2', 'J_1', 'J_2', 'HS', 'Suz', 'Fi_22', 'M (Monster)'],
    orderFormula: 'Fixed (26 groups)',
    vizType: 'network',
    icon: 'monster'
  }
];

export const CLASSIFICATION_INFO = {
  title: 'Classification of Finite Simple Groups',
  subtitle: 'Every finite simple group belongs to one of these families',
  theorem: 'Every finite simple group is isomorphic to one of: a cyclic group Z_p of prime order, an alternating group A_n (n ≥ 5), a group of Lie type (classical or exceptional, possibly twisted), or one of the 26 sporadic groups.',
  totalFamilies: 4,
  infiniteFamilies: 3,
  sporadicCount: 26
};
