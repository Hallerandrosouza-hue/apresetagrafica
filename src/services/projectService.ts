import { Project } from '../types';

const INITIAL_PROJECTS: Project[] = [
  {
    id: "proj_1",
    userId: "mock-user-123",
    name: "FROTA LOGÍSTICA G6",
    vehicle: "VW SAVEIRO G6",
    vehicleType: "Pickup",
    year: 2015,
    material: "Gloss Carbon Fiber",
    status: "approved",
    imageUrl: "https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?q=80&w=700&auto=format&fit=crop",
    scale: 1.0,
    opacity: 100,
    rotation: 0,
    artworkUrl: null,
    artworkName: null,
    updatedAt: Date.now() - 7200000,
    createdAt: Date.now() - 86400000 * 5,
  },
  {
    id: "proj_2",
    userId: "mock-user-123",
    name: "DESIGN RAPTOR V2",
    vehicle: "HYPERION GT",
    vehicleType: "Sports Coupe",
    year: 2024,
    material: "Matte Midnight",
    status: "draft",
    imageUrl: "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?q=80&w=700&auto=format&fit=crop",
    scale: 1.2,
    opacity: 85,
    rotation: 45,
    artworkUrl: null,
    artworkName: null,
    updatedAt: Date.now() - 86400000,
    createdAt: Date.now() - 86400000 * 2,
  },
  {
    id: "proj_3",
    userId: "mock-user-123",
    name: "CAMPANHA VERÃO 25",
    vehicle: "TRANSIT WRAP",
    vehicleType: "Van XL",
    year: 2023,
    material: "Digital Print Gloss",
    status: "exported",
    imageUrl: "https://images.unsplash.com/photo-1518241353330-0f7941c2d9b5?q=80&w=700&auto=format&fit=crop",
    scale: 1.0,
    opacity: 100,
    rotation: 0,
    artworkUrl: null,
    artworkName: null,
    updatedAt: Date.now() - 86400000 * 3,
    createdAt: Date.now() - 86400000 * 10,
  }
];

export async function getProjects(userId: string): Promise<Project[]> {
  const local = localStorage.getItem(`guarasix_projects_${userId}`);
  if (!local) {
    localStorage.setItem(`guarasix_projects_${userId}`, JSON.stringify(INITIAL_PROJECTS));
    return INITIAL_PROJECTS;
  }
  return JSON.parse(local);
}

export async function saveProject(project: Project): Promise<Project> {
  const updated = { ...project, updatedAt: Date.now() };
  const list = await getProjects(project.userId);
  const index = list.findIndex(p => p.id === project.id);
  if (index >= 0) {
    list[index] = updated;
  } else {
    list.push(updated);
  }
  localStorage.setItem(`guarasix_projects_${project.userId}`, JSON.stringify(list));
  return updated;
}

export async function deleteProject(projectId: string, userId: string): Promise<void> {
  const list = await getProjects(userId);
  const filtered = list.filter(p => p.id !== projectId);
  localStorage.setItem(`guarasix_projects_${userId}`, JSON.stringify(filtered));
}
