import type { DoctorProfile } from '../data/doctors';
import type { CentreState, DiabetesCentre } from '../data/centres';
import type { PatientService } from '../data/services';
import type { BlogPost } from '../data/blogs';

export function filterDoctors(
  doctors: readonly DoctorProfile[],
  query: string,
  department: string,
  branchQuery: string
): DoctorProfile[] {
  const q = query.trim().toLowerCase();
  const dept = department.trim().toLowerCase();
  const br = branchQuery.trim().toLowerCase();

  return doctors.filter((doc) => {
    const matchesQuery =
      !q ||
      doc.name.toLowerCase().includes(q) ||
      doc.designation.toLowerCase().includes(q) ||
      doc.degree.toLowerCase().includes(q) ||
      doc.branch.toLowerCase().includes(q) ||
      doc.areasOfExpertise.some((area) => area.toLowerCase().includes(q));

    const matchesDept =
      !dept || dept === 'all' || doc.department.toLowerCase().includes(dept);

    const matchesBranch =
      !br || br === 'all' || doc.branch.toLowerCase().includes(br) || doc.designation.toLowerCase().includes(br);

    return matchesQuery && matchesDept && matchesBranch;
  });
}

export function filterCentres(
  states: readonly CentreState[],
  selectedState: string,
  query: string
): DiabetesCentre[] {
  const q = query.trim().toLowerCase();
  const targetState = selectedState.trim().toLowerCase();

  const pool =
    !targetState || targetState === 'all'
      ? states.flatMap((s) => s.centres)
      : states
          .filter((s) => s.state.toLowerCase() === targetState || s.slug.toLowerCase() === targetState)
          .flatMap((s) => s.centres);

  if (!q) return pool;

  return pool.filter(
    (c) =>
      c.title.toLowerCase().includes(q) ||
      c.address.toLowerCase().includes(q) ||
      c.state.toLowerCase().includes(q) ||
      c.phone.toLowerCase().includes(q)
  );
}

export interface SearchHit {
  type: 'Doctor' | 'Centre' | 'Department' | 'Article';
  title: string;
  subtitle: string;
  path: string;
}

export function globalSiteSearch(
  query: string,
  doctors: readonly DoctorProfile[],
  states: readonly CentreState[],
  services: readonly PatientService[],
  blogs: readonly BlogPost[],
  limit = 16
): SearchHit[] {
  const q = query.trim().toLowerCase();
  if (q.length < 2) return [];

  const hits: SearchHit[] = [];

  for (const s of services) {
    if (s.title.toLowerCase().includes(q) || s.summary.toLowerCase().includes(q)) {
      hits.push({
        type: 'Department',
        title: s.title,
        subtitle: s.category,
        path: s.route,
      });
    }
  }

  for (const d of doctors) {
    if (
      d.name.toLowerCase().includes(q) ||
      d.department.toLowerCase().includes(q) ||
      d.branch.toLowerCase().includes(q)
    ) {
      hits.push({
        type: 'Doctor',
        title: d.name,
        subtitle: `${d.designation}${d.branch ? ` · ${d.branch}` : ''}`,
        path: `/doctors/${d.slug}`,
      });
    }
  }

  for (const st of states) {
    for (const c of st.centres) {
      if (
        c.title.toLowerCase().includes(q) ||
        c.address.toLowerCase().includes(q) ||
        c.state.toLowerCase().includes(q)
      ) {
        hits.push({
          type: 'Centre',
          title: c.title,
          subtitle: c.state,
          path: `/our-diabetes-centers?state=${encodeURIComponent(c.state)}`,
        });
      }
    }
  }

  for (const b of blogs) {
    if (b.title.toLowerCase().includes(q) || b.excerpt.toLowerCase().includes(q)) {
      hits.push({
        type: 'Article',
        title: b.title,
        subtitle: b.readTime,
        path: `/blog/${b.slug}`,
      });
    }
  }

  return hits.slice(0, limit);
}
