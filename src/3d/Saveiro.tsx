import { useEffect, useMemo } from 'react';
import { useGLTF, useTexture } from '@react-three/drei';
import * as THREE from 'three';
import { useGerenciadorDeTexturas } from './GerenciadorDeTexturas';

function gerarUVBoxMapping(geometry: THREE.BufferGeometry, escala = 1) {
  geometry.computeBoundingBox();
  const box = geometry.boundingBox!;
  const size = new THREE.Vector3();
  box.getSize(size);

  const pos = geometry.attributes.position;
  const nor = geometry.attributes.normal;
  const uvs = new Float32Array(pos.count * 2);

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i) - box.min.x;
    const y = pos.getY(i) - box.min.y;
    const z = pos.getZ(i) - box.min.z;

    const nx = Math.abs(nor ? nor.getX(i) : 0);
    const ny = Math.abs(nor ? nor.getY(i) : 0);
    const nz = Math.abs(nor ? nor.getZ(i) : 0);

    let u: number, v: number;

    if (nx >= ny && nx >= nz) {
      u = z / size.z;
      v = y / size.y;
    } else if (ny >= nx && ny >= nz) {
      u = 1 - x / size.x;
      v = z / size.z;
    } else {
      u = x / size.x;
      v = y / size.y;
    }

    uvs[i * 2] = u * escala;
    uvs[i * 2 + 1] = v * escala;
  }
  geometry.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
}

interface TexturaConfig {
  url: string;
  escala: number;
  offset: [number, number];
}

function PecaComTextura({
  geometry,
  onClick,
  config,
}: {
  geometry: THREE.BufferGeometry;
  onClick: (e: THREE.Event) => void;
  config: TexturaConfig;
}) {
  const textura = useTexture(config.url);

  useEffect(() => {
    textura.colorSpace = THREE.SRGBColorSpace;
    textura.wrapS = textura.wrapT = THREE.RepeatWrapping;
    textura.repeat.set(1 / (config.escala || 1), 1 / (config.escala || 1));
    textura.offset.set(config.offset[0], config.offset[1]);
    textura.needsUpdate = true;
  }, [textura, config]);

  useMemo(() => {
    if (!geometry.attributes.uv) gerarUVBoxMapping(geometry, 1.5);
  }, [geometry]);

  return (
    <mesh geometry={geometry} onClick={onClick}>
      <meshStandardMaterial map={textura} color="#ffffff" roughness={0.2} metalness={0.3} />
    </mesh>
  );
}

interface CoresType {
  lataria: string;
  teto: string;
}

interface SaveiroProps {
  Clickpeca: (nome: string) => void;
  cores: CoresType;
  pecaSelecionada?: string | null;
  [key: string]: unknown;
}

export function Saveiro({ Clickpeca, cores, pecaSelecionada, ...props }: SaveiroProps) {
  const { nodes, materials } = useGLTF('/saveiro.glb') as any;
  const { texturas } = useGerenciadorDeTexturas();

  const pecas = [
    { nome: 'capo', geom: nodes.capo.geometry, cor: cores.lataria },
    { nome: 'traseira', geom: nodes.traseira.geometry, cor: cores.lataria },
    { nome: 'porta_direita', geom: nodes.porta_direita.geometry, cor: cores.lataria },
    { nome: 'porta_esquerda', geom: nodes.porta_esquerda.geometry, cor: cores.lataria },
    { nome: 'teto', geom: nodes.teto.geometry, cor: cores.teto },
  ];

  return (
    <group {...props} dispose={null}>
      <mesh geometry={nodes.empty_2.geometry} material={materials.Material_0} />
      <mesh geometry={nodes.pneus.geometry} material={materials.Material_1} />
      <mesh geometry={nodes.vidros.geometry} material={materials.Material_10} />
      {pecas.map((peca) => {
        const config = texturas[peca.nome];
        const isSelected = pecaSelecionada === peca.nome ||
          (pecaSelecionada === 'porta' && (peca.nome === 'porta_direita' || peca.nome === 'porta_esquerda'));
        return config ? (
          <PecaComTextura
            key={peca.nome}
            geometry={peca.geom}
            config={config}
            onClick={(e: any) => { e.stopPropagation(); Clickpeca(peca.nome); }}
          />
        ) : (
          <mesh
            key={peca.nome}
            geometry={peca.geom}
            onClick={(e) => { e.stopPropagation(); Clickpeca(peca.nome); }}
          >
            <meshStandardMaterial
              color={peca.cor}
              roughness={0.2}
              metalness={0.3}
              emissive={isSelected ? new THREE.Color('#F27D26') : new THREE.Color('#000000')}
              emissiveIntensity={isSelected ? 0.15 : 0}
            />
          </mesh>
        );
      })}
    </group>
  );
}

useGLTF.preload('/saveiro.glb');
