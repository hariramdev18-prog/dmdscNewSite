import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateIdrsScore, calculateBmi, validateAppointmentForm } from './calculators';
import { filterDoctors, filterCentres, globalSiteSearch } from './filters';
import { DOCTORS } from '../data/doctors';
import { CENTRE_STATES } from '../data/centres';
import { PATIENT_SERVICES } from '../data/services';
import { BLOG_POSTS } from '../data/blogs';
import {
  HERO_PILLARS,
  MEDICAL_SPECIALTIES,
  HEALTHCARE_SERVICES,
  DIABETES_360_NODES,
  ENDOCRINOLOGY_CAPABILITIES,
} from '../data/homeSections';

test('IDRS calculator computes low, moderate, and high risk scores accurately', () => {
  const low = calculateIdrsScore({
    age: 28,
    gender: 'male',
    waistCm: 84,
    activity: 'vigorous',
    familyHistory: 'none',
  });
  assert.equal(low.score, 0);
  assert.equal(low.category, 'Low Risk');

  const moderate = calculateIdrsScore({
    age: 42, // +20
    gender: 'female',
    waistCm: 85, // +10
    activity: 'moderate', // +10
    familyHistory: 'none', // 0
  });
  assert.equal(moderate.score, 40);
  assert.equal(moderate.category, 'Moderate Risk');

  const high = calculateIdrsScore({
    age: 55, // +30
    gender: 'male',
    waistCm: 104, // +20
    activity: 'sedentary', // +30
    familyHistory: 'both_parents', // +20
  });
  assert.equal(high.score, 100);
  assert.equal(high.category, 'High Risk');
});

test('BMI calculator follows Asian clinical thresholds', () => {
  const normal = calculateBmi(60, 170);
  assert.equal(normal.asianCategory, 'Normal');
  assert.ok(normal.bmi >= 20 && normal.bmi <= 21);

  const overweight = calculateBmi(70, 170);
  assert.equal(overweight.asianCategory, 'Overweight');

  const obese = calculateBmi(82, 170);
  assert.equal(obese.asianCategory, 'Obese');
});

test('Appointment validation rejects missing required fields and invalid phone/email', () => {
  const errs = validateAppointmentForm({
    patientName: '',
    phone: '123',
    email: 'invalid-email',
    state: '',
    centre: '',
    department: 'Diabetology',
    doctorSlug: '',
    preferredDate: '',
    timeSlot: '',
  });
  assert.ok(errs.patientName);
  assert.ok(errs.phone);
  assert.ok(errs.email);
  assert.ok(errs.state);
  assert.ok(errs.centre);
  assert.ok(errs.preferredDate);
  assert.ok(errs.timeSlot);

  const valid = validateAppointmentForm({
    patientName: 'Ananya Krishnan',
    phone: '9840012345',
    email: 'ananya@example.com',
    state: 'Tamil Nadu',
    centre: 'Diabetes Centre in Gopalapuram',
    department: 'Diabetology',
    doctorSlug: 'dr-v-mohan',
    preferredDate: '2026-11-20',
    timeSlot: '09:30 AM',
  });
  assert.deepEqual(valid, {});
});

test('Official data integrity: 76 doctors, 8 states, 52 centres, 22+ services, 12 blogs', () => {
  assert.equal(DOCTORS.length, 76);
  assert.equal(CENTRE_STATES.length, 8);
  const totalCentres = CENTRE_STATES.reduce((acc, s) => acc + s.centres.length, 0);
  assert.equal(totalCentres, 52);
  assert.ok(PATIENT_SERVICES.length >= 22);
  assert.ok(BLOG_POSTS.length >= 12);
});

test('Doctor, Centre, and Global search filters return accurate matches', () => {
  const mohan = filterDoctors(DOCTORS, 'Dr. V. Mohan', 'all', 'all');
  assert.ok(mohan.some((d) => d.slug === 'dr-v-mohan'));

  const tnCentres = filterCentres(CENTRE_STATES, 'Tamil Nadu', 'Gopalapuram');
  assert.equal(tnCentres.length, 1);
  assert.ok(tnCentres[0].title.includes('Gopalapuram'));

  const hits = globalSiteSearch('Eye', DOCTORS, CENTRE_STATES, PATIENT_SERVICES, BLOG_POSTS);
  assert.ok(hits.some((h) => h.type === 'Department' && h.title.includes('Eye')));
});

test('Homepage sections strictly separate 8 Medical Specialties and 10 Healthcare Services with valid routes', () => {
  assert.equal(HERO_PILLARS.length, 4);
  assert.equal(MEDICAL_SPECIALTIES.length, 8);
  assert.equal(HEALTHCARE_SERVICES.length, 10);
  assert.equal(DIABETES_360_NODES.length, 8);
  assert.ok(ENDOCRINOLOGY_CAPABILITIES.length >= 4);

  const specialtyTitles = MEDICAL_SPECIALTIES.map((m) => m.title);
  const serviceTitles = HEALTHCARE_SERVICES.map((s) => s.title);

  // Strict separation: zero overlap between Medical Specialties and Healthcare Services
  const overlap = specialtyTitles.filter((t) => serviceTitles.includes(t));
  assert.deepEqual(overlap, []);

  // Required Medical Specialties present
  [
    'Cardiac Care',
    'Kidney Care',
    'Liver Care',
    'Foot & Orthopaedic Care',
    'Gastroenterology',
    'Urology',
    'Surgical Services',
    'Endocrinology',
  ].forEach((req) => assert.ok(specialtyTitles.includes(req), `Missing specialty: ${req}`));

  // Required Healthcare Services present
  [
    'Diet & Nutrition',
    'Pregnancy & Gestational Diabetes (GDM)',
    'Weight Management',
    'Stress Management',
    'Healthy Living',
    'Corporate Healthcare',
    'Sleep Management',
    'Home Care',
    'Laboratory Services',
    'Pharmacy',
  ].forEach((req) => assert.ok(serviceTitles.includes(req), `Missing service: ${req}`));

  // Required Diabetes 360 nodes present
  const nodeTitles = DIABETES_360_NODES.map((n) => n.title);
  [
    'Cardiac Care',
    'Kidney Care',
    'Liver Care',
    'Foot Care',
    'Eye Care',
    'Nutrition',
    'Diagnostics',
    'Pharmacy',
  ].forEach((req) => assert.ok(nodeTitles.includes(req), `Missing 360 node: ${req}`));

  // Every route starts with / or #
  [
    ...HERO_PILLARS,
    ...MEDICAL_SPECIALTIES,
    ...HEALTHCARE_SERVICES,
    ...DIABETES_360_NODES,
    ...ENDOCRINOLOGY_CAPABILITIES,
  ].forEach((item) => {
    assert.ok(item.route.startsWith('/') || item.route.startsWith('#'), `Invalid route: ${item.route}`);
  });
});
