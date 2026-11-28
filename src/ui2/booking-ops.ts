import fc from "fast-check";
import {
  PATIENT_IDS,
  SCHEDULE_IDS,
  type BookingOp,
  type ScheduleId,
} from "./booking";

const scheduleArb = fc.constantFrom<ScheduleId>(...SCHEDULE_IDS);
const patientArb = fc.constantFrom(...PATIENT_IDS);

export const bookingOpArb: fc.Arbitrary<BookingOp> = fc.oneof(
  fc.tuple(fc.constant("book" as const), scheduleArb, patientArb),
  fc.tuple(fc.constant("cancel" as const), scheduleArb, patientArb),
  fc.tuple(fc.constant("suspend" as const), scheduleArb),
  fc.tuple(fc.constant("unsuspend" as const), scheduleArb),
);

export const bookingSeqArb = fc.array(bookingOpArb, { minLength: 1, maxLength: 7 });

export function labelBooking(op: BookingOp): string {
  const [kind, id] = op;
  if (kind === "book") return `${id} 预约 ${op[2]}`;
  if (kind === "cancel") return `${id} 退号 ${op[2]}`;
  if (kind === "suspend") return `${id} 停诊`;
  return `${id} 复诊`;
}
