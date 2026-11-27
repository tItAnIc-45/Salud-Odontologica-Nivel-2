import { Appointment } from "../models/Appointment.js";
import { BlockedDay } from "../models/BlockedDay.js";
import { Treatment } from "../models/Treatment.js";
import { Service } from "../models/Service.js";
import { Content } from "../models/Content.js";
import { EXTRA_SERVICE_OPTIONS } from "../../../shared/defaultContent.js";
import { addDaysISO, bad, dow, HttpError, isHM, isISODate, mondayOf, nowHM, str, todayISO } from "../utils.js";

export const AppointmentController = {
  // Horas ocupadas (sin revelar de quién son) y días bloqueados.
  async availability(req, res) {
    const { from, to } = req.query;
    if (!isISODate(from) || !isISODate(to) || to < from || to > addDaysISO(from, 62)) throw bad("Rango de fechas inválido.");
    res.json({ busy: await Appointment.busy(from, to), blocked: await BlockedDay.between(from, to) });
  },

  mine: async (req, res) => res.json(await Appointment.upcomingForUser(req.user.id, todayISO())),
  history: async (req, res) => res.json(await Treatment.forUser(req.user.id)),

  async book(req, res) {
    const day = req.body.day, slot = req.body.slot, service = str(req.body.service, 80);
    if (!isISODate(day) || !isHM(slot)) throw bad("Fecha u hora inválida.");
    const options = [...EXTRA_SERVICE_OPTIONS, ...(await Service.visible()).map((s) => s.title)];
    if (!options.includes(service)) throw bad("Elige un tratamiento de la lista.");

    const today = todayISO();
    if (day < today || (day === today && slot <= nowHM())) throw bad("No puedes reservar en una fecha u hora pasada.");
    const lastDay = addDaysISO(mondayOf(today), (await Content.weeksAhead()) * 7 - 1);
    if (day > lastDay) throw bad("Aún no se abren reservas para esa fecha.");
    if (!((await Content.schedule())[dow(day)] || []).includes(slot)) throw bad("Esa hora no está en el horario de atención.");
    if (await BlockedDay.has(day)) throw bad("Ese día no hay atención.");
    if ((await Appointment.upcomingForUser(req.user.id, today)).length >= 5) throw bad("Ya tienes 5 citas pendientes. Cancela una para reservar otra.");

    try {
      res.status(201).json(await Appointment.create({ user_id: req.user.id, day, slot, service }));
    } catch (e) {
      if (e.code === "ER_DUP_ENTRY") throw new HttpError(409, "Esa hora acaba de ser tomada por otra persona. Elige otra.", "SLOT_TAKEN");
      throw e;
    }
  },

  async cancel(req, res) {
    const a = await Appointment.findById(Number(req.params.id));
    if (!a || a.user_id !== req.user.id) throw new HttpError(404, "No encontramos esa cita.");
    await Appointment.cancel(a.id);
    res.json({ ok: true });
  }
};
