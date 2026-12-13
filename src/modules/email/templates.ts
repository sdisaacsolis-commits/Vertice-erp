import { z } from "zod";
import { formatDate, formatDateTime, formatMoney } from "@/lib/utils";
import { renderLayout, type Rendered } from "./layout";

/**
 * Catálogo de correos de Vértice. Cada plantilla valida sus datos, declara en qué fase del plan
 * se conecta a su evento y trae datos de ejemplo para la vista previa y las pruebas.
 */
const url = z
  .string()
  .url()
  .refine((u) => /^https?:\/\//.test(u), "Solo enlaces http(s)");
const money = z.number().finite();
const rfc = z.string().regex(/^[A-ZÑ&]{3,4}\d{6}[A-Z\d]{3}$/, "RFC inválido");
const person = z.string().trim().min(1).max(120);

type Def<S extends z.ZodType> = {
  key: string;
  name: string;
  description: string;
  /** Fase del plan en que el evento que lo dispara queda conectado. */
  phase: number;
  audience: "Usuario" | "Cliente" | "Proveedor" | "Dueño de la empresa";
  schema: S;
  sample: z.input<S>;
  build: (d: z.output<S>) => { subject: string } & Rendered;
};

function def<S extends z.ZodType>(d: Def<S>) {
  return d;
}

// ─────────────────────────── Cuenta y acceso (fase 1) ───────────────────────────

const signupWelcome = def({
  key: "registro-bienvenida",
  name: "Bienvenida al registrar la empresa",
  description: "Se envía al dueño cuando da de alta su empresa en Vértice.",
  phase: 1,
  audience: "Dueño de la empresa",
  schema: z.object({
    name: person,
    companyName: person,
    planName: z.string().min(1),
    maxUsers: z.number().int().positive(),
    loginUrl: url,
  }),
  sample: {
    name: "Mariana López",
    companyName: "Ferretería El Clavo",
    planName: "Plan Crecimiento",
    maxUsers: 10,
    loginUrl: "https://app.vertice.example/login",
  },
  build: (d) => ({
    subject: `Bienvenida a Vértice, ${d.companyName} ya está lista`,
    ...renderLayout({
      preheader: "Tu empresa ya está dada de alta. Estos son tus siguientes pasos.",
      heading: `¡Bienvenida, ${d.name}!`,
      blocks: [
        { kind: "p", text: `${d.companyName} ya está dada de alta en Vértice. Para arrancar te sugerimos:` },
        {
          kind: "table",
          head: ["Paso", "Qué hacer"],
          rows: [
            ["1", "Sube el certificado de sello digital (CSD) de tu empresa"],
            ["2", "Importa tu catálogo de productos desde Excel"],
            ["3", "Invita a tu equipo y asígnale roles"],
          ],
        },
        {
          kind: "details",
          rows: [
            ["Plan", d.planName],
            ["Usuarios incluidos", String(d.maxUsers)],
          ],
        },
        { kind: "button", label: "Entrar a Vértice", url: d.loginUrl },
      ],
      reason: "Recibes este correo porque registraste una empresa en Vértice ERP.",
    }),
  }),
});

const confirmEmail = def({
  key: "confirmar-correo",
  name: "Confirmación de correo",
  description: "Verifica que el correo pertenece a quien se registró. Sin confirmar no se puede entrar.",
  phase: 1,
  audience: "Usuario",
  schema: z.object({
    name: person,
    confirmUrl: url,
    code: z.string().regex(/^\d{6}$/),
    expiresInHours: z.number().int().positive(),
  }),
  sample: {
    name: "Mariana López",
    confirmUrl: "https://app.vertice.example/confirmar?t=ejemplo",
    code: "482913",
    expiresInHours: 24,
  },
  build: (d) => ({
    subject: "Confirma tu correo en Vértice",
    ...renderLayout({
      preheader: `Tu código es ${d.code}. Vence en ${d.expiresInHours} horas.`,
      heading: "Confirma tu correo",
      blocks: [
        { kind: "p", text: `Hola, ${d.name}. Para activar tu cuenta confirma que este correo es tuyo.` },
        { kind: "button", label: "Confirmar mi correo", url: d.confirmUrl },
        { kind: "p", text: "O escribe este código en la pantalla de confirmación:" },
        { kind: "code", text: d.code },
        {
          kind: "note",
          text: `El enlace y el código vencen en ${d.expiresInHours} horas. Si tú no creaste esta cuenta, ignora este correo.`,
        },
      ],
      reason: "Recibes este correo porque alguien se registró en Vértice ERP con esta dirección.",
    }),
  }),
});

const userInvitation = def({
  key: "invitacion-usuario",
  name: "Invitación de usuario",
  description: "Un administrador invita a una persona a su empresa con un rol.",
  phase: 1,
  audience: "Usuario",
  schema: z.object({
    inviterName: person,
    companyName: person,
    roleName: z.string().min(1),
    acceptUrl: url,
    expiresInDays: z.number().int().positive(),
  }),
  sample: {
    inviterName: "Mariana López",
    companyName: "Ferretería El Clavo",
    roleName: "Cajero",
    acceptUrl: "https://app.vertice.example/invitacion?t=ejemplo",
    expiresInDays: 7,
  },
  build: (d) => ({
    subject: `${d.inviterName} te invitó a ${d.companyName} en Vértice`,
    ...renderLayout({
      preheader: `Únete como ${d.roleName}. La invitación vence en ${d.expiresInDays} días.`,
      heading: `Te invitaron a ${d.companyName}`,
      blocks: [
        { kind: "p", text: `${d.inviterName} te invitó a trabajar en ${d.companyName} con Vértice ERP.` },
        {
          kind: "details",
          rows: [
            ["Empresa", d.companyName],
            ["Rol", d.roleName],
            ["Vence en", `${d.expiresInDays} días`],
          ],
        },
        { kind: "button", label: "Aceptar invitación", url: d.acceptUrl },
        {
          kind: "note",
          text: "Si no esperabas esta invitación, ignora este correo. Nadie tendrá acceso con tu dirección hasta que la aceptes.",
        },
      ],
      reason: `Recibes este correo porque ${d.inviterName} escribió tu dirección al invitar a su equipo.`,
    }),
  }),
});

const passwordReset = def({
  key: "recuperar-contrasena",
  name: "Recuperar contraseña",
  description: "Enlace de un solo uso para definir una contraseña nueva.",
  phase: 1,
  audience: "Usuario",
  schema: z.object({ name: person, resetUrl: url, expiresInMinutes: z.number().int().positive() }),
  sample: {
    name: "Mariana López",
    resetUrl: "https://app.vertice.example/recuperar?t=ejemplo",
    expiresInMinutes: 30,
  },
  build: (d) => ({
    subject: "Restablece tu contraseña de Vértice",
    ...renderLayout({
      preheader: `El enlace vence en ${d.expiresInMinutes} minutos y solo se puede usar una vez.`,
      heading: "Restablece tu contraseña",
      blocks: [
        { kind: "p", text: `Hola, ${d.name}. Recibimos una solicitud para cambiar tu contraseña.` },
        { kind: "button", label: "Crear contraseña nueva", url: d.resetUrl },
        {
          kind: "note",
          tone: "warning",
          text: `El enlace vence en ${d.expiresInMinutes} minutos y solo funciona una vez. Si tú no lo pediste, ignora este correo: tu contraseña actual sigue funcionando.`,
        },
      ],
      reason: "Recibes este correo porque se pidió restablecer la contraseña de tu cuenta.",
    }),
  }),
});

const passwordChanged = def({
  key: "contrasena-cambiada",
  name: "Aviso de contraseña cambiada",
  description: "Aviso de seguridad cada vez que cambia la contraseña.",
  phase: 1,
  audience: "Usuario",
  schema: z.object({ name: person, changedAt: z.coerce.date(), recoverUrl: url }),
  sample: {
    name: "Mariana López",
    changedAt: new Date("2026-12-13T18:30:00Z"),
    recoverUrl: "https://app.vertice.example/recuperar",
  },
  build: (d) => ({
    subject: "Tu contraseña de Vértice cambió",
    ...renderLayout({
      preheader: "Si fuiste tú, no necesitas hacer nada.",
      heading: "Tu contraseña cambió",
      blocks: [
        {
          kind: "p",
          text: `Hola, ${d.name}. La contraseña de tu cuenta se cambió el ${formatDateTime(d.changedAt)}.`,
        },
        {
          kind: "p",
          text: "Si fuiste tú, no necesitas hacer nada. Si no reconoces este cambio, recupera tu cuenta de inmediato:",
        },
        { kind: "button", label: "Recuperar mi cuenta", url: d.recoverUrl },
      ],
      reason: "Te avisamos de cada cambio de contraseña para proteger tu cuenta.",
    }),
  }),
});

const accountLocked = def({
  key: "cuenta-bloqueada",
  name: "Cuenta bloqueada por intentos fallidos",
  description: "Se bloquea el acceso temporalmente tras varios intentos de contraseña incorrecta.",
  phase: 1,
  audience: "Usuario",
  schema: z.object({
    name: person,
    attempts: z.number().int().positive(),
    unlockAt: z.coerce.date(),
    resetUrl: url,
  }),
  sample: {
    name: "Mariana López",
    attempts: 5,
    unlockAt: new Date("2026-12-13T19:00:00Z"),
    resetUrl: "https://app.vertice.example/recuperar",
  },
  build: (d) => ({
    subject: "Bloqueamos el acceso a tu cuenta de Vértice por seguridad",
    ...renderLayout({
      preheader: `Hubo ${d.attempts} intentos fallidos. El acceso se reactiva solo.`,
      heading: "Bloqueamos tu acceso por seguridad",
      blocks: [
        {
          kind: "p",
          text: `Hola, ${d.name}. Detectamos ${d.attempts} intentos de inicio de sesión con contraseña incorrecta en tu cuenta.`,
        },
        { kind: "details", rows: [["Acceso disponible de nuevo", formatDateTime(d.unlockAt)]] },
        { kind: "p", text: "Si no fuiste tú, te recomendamos cambiar tu contraseña:" },
        { kind: "button", label: "Cambiar contraseña", url: d.resetUrl },
      ],
      reason: "Te avisamos cuando bloqueamos tu cuenta para protegerla.",
    }),
  }),
});

const userLimitReached = def({
  key: "limite-usuarios",
  name: "Límite de usuarios del plan alcanzado",
  description: "Avisa al dueño que ya no puede invitar más usuarios con su plan actual.",
  phase: 1,
  audience: "Dueño de la empresa",
  schema: z.object({
    name: person,
    companyName: person,
    planName: z.string().min(1),
    maxUsers: z.number().int().positive(),
    manageUrl: url,
  }),
  sample: {
    name: "Mariana López",
    companyName: "Ferretería El Clavo",
    planName: "Plan Crecimiento",
    maxUsers: 10,
    manageUrl: "https://app.vertice.example/configuracion/usuarios",
  },
  build: (d) => ({
    subject: `${d.companyName} llegó al límite de usuarios de su plan`,
    ...renderLayout({
      preheader: `Tu plan incluye ${d.maxUsers} usuarios activos y ya están todos ocupados.`,
      heading: "Llegaste al límite de usuarios",
      blocks: [
        {
          kind: "p",
          text: `Hola, ${d.name}. ${d.companyName} ya tiene los ${d.maxUsers} usuarios activos que incluye el ${d.planName}.`,
        },
        {
          kind: "p",
          text: "Para sumar a alguien más puedes desactivar a un usuario que ya no lo use o cambiar de plan.",
        },
        { kind: "button", label: "Administrar usuarios", url: d.manageUrl },
      ],
      reason: "Recibes este correo porque eres responsable de la cuenta de tu empresa en Vértice.",
    }),
  }),
});

// ─────────────────────────── Documentos de negocio (fases 3 a 5) ───────────────────────────

const sender = z.object({ name: person, rfc });

const purchaseOrderSent = def({
  key: "orden-de-compra",
  name: "Orden de compra al proveedor",
  description: "Envía la orden de compra en PDF al proveedor.",
  phase: 3,
  audience: "Proveedor",
  schema: z.object({
    sender,
    supplierName: person,
    folio: z.string().min(1),
    total: money,
    deliveryDate: z.coerce.date(),
    deliveryAddress: z.string().min(1),
  }),
  sample: {
    sender: { name: "Ferretería El Clavo", rfc: "FEC190312AB1" },
    supplierName: "Herramientas del Bajío",
    folio: "OC-000128",
    total: 48250.5,
    deliveryDate: new Date("2026-12-20T00:00:00Z"),
    deliveryAddress: "Av. Juárez 120, Centro, León, Gto.",
  },
  build: (d) => ({
    subject: `Orden de compra ${d.folio} de ${d.sender.name}`,
    ...renderLayout({
      sender: d.sender,
      preheader: `Total ${formatMoney(d.total)}. Entrega el ${formatDate(d.deliveryDate)}.`,
      heading: `Orden de compra ${d.folio}`,
      blocks: [
        {
          kind: "p",
          text: `Hola, ${d.supplierName}. Te enviamos nuestra orden de compra. El PDF va adjunto.`,
        },
        {
          kind: "details",
          rows: [
            ["Folio", d.folio],
            ["Total", formatMoney(d.total)],
            ["Fecha de entrega", formatDate(d.deliveryDate)],
            ["Entregar en", d.deliveryAddress],
          ],
        },
        { kind: "note", text: "Para agilizar el pago, incluye el folio de esta orden en tu factura." },
      ],
      reason: `Recibes este correo porque ${d.sender.name} te registró como proveedor.`,
    }),
  }),
});

const quoteSent = def({
  key: "cotizacion",
  name: "Cotización al cliente",
  description: "Envía la cotización en PDF con su vigencia.",
  phase: 4,
  audience: "Cliente",
  schema: z.object({
    sender,
    customerName: person,
    folio: z.string().min(1),
    total: money,
    validUntil: z.coerce.date(),
  }),
  sample: {
    sender: { name: "Ferretería El Clavo", rfc: "FEC190312AB1" },
    customerName: "Constructora Robles",
    folio: "COT-000412",
    total: 15890,
    validUntil: new Date("2026-12-27T00:00:00Z"),
  },
  build: (d) => ({
    subject: `Cotización ${d.folio} de ${d.sender.name}`,
    ...renderLayout({
      sender: d.sender,
      preheader: `Total ${formatMoney(d.total)}, vigente hasta el ${formatDate(d.validUntil)}.`,
      heading: `Cotización ${d.folio}`,
      blocks: [
        {
          kind: "p",
          text: `Hola, ${d.customerName}. Gracias por tu interés. La cotización va adjunta en PDF.`,
        },
        {
          kind: "details",
          rows: [
            ["Folio", d.folio],
            ["Total", formatMoney(d.total)],
            ["Vigente hasta", formatDate(d.validUntil)],
          ],
        },
        { kind: "p", text: "Para confirmar tu pedido, responde a este correo." },
      ],
      reason: `Recibes este correo porque solicitaste una cotización a ${d.sender.name}.`,
    }),
  }),
});

const paymentReminder = def({
  key: "recordatorio-pago",
  name: "Recordatorio de pago y estado de cuenta",
  description: "Facturas vencidas y saldo pendiente del cliente.",
  phase: 4,
  audience: "Cliente",
  schema: z.object({
    sender,
    customerName: person,
    invoices: z
      .array(
        z.object({
          folio: z.string().min(1),
          dueDate: z.coerce.date(),
          balance: money,
          daysOverdue: z.number().int(),
        }),
      )
      .min(1),
    paymentInstructions: z.string().min(1),
  }),
  sample: {
    sender: { name: "Ferretería El Clavo", rfc: "FEC190312AB1" },
    customerName: "Constructora Robles",
    invoices: [
      { folio: "A-1043", dueDate: new Date("2026-11-20T00:00:00Z"), balance: 12400, daysOverdue: 23 },
      { folio: "A-1067", dueDate: new Date("2026-12-05T00:00:00Z"), balance: 5320.75, daysOverdue: 8 },
    ],
    paymentInstructions:
      "Transferencia a la CLABE 012180001234567891 (BBVA) a nombre de Ferretería El Clavo. Referencia: tu RFC.",
  },
  build: (d) => {
    const total = d.invoices.reduce((s, i) => s + i.balance, 0);
    return {
      subject: `Saldo pendiente con ${d.sender.name}: ${formatMoney(total)}`,
      ...renderLayout({
        sender: d.sender,
        preheader: `${d.invoices.length} factura(s) con saldo por ${formatMoney(total)}.`,
        heading: "Recordatorio de pago",
        blocks: [
          { kind: "p", text: `Hola, ${d.customerName}. Te compartimos las facturas con saldo pendiente:` },
          {
            kind: "table",
            head: ["Factura", "Vencimiento", "Días vencida", "Saldo"],
            rows: d.invoices.map((i) => [
              i.folio,
              formatDate(i.dueDate),
              String(i.daysOverdue),
              formatMoney(i.balance),
            ]),
            alignRight: [2, 3],
          },
          { kind: "details", rows: [["Total pendiente", formatMoney(total)]] },
          { kind: "note", text: d.paymentInstructions },
          {
            kind: "p",
            text: "Si ya realizaste el pago, responde a este correo con tu comprobante y lo aplicamos. Gracias.",
          },
        ],
        reason: `Recibes este correo porque tienes cuenta de crédito con ${d.sender.name}.`,
      }),
    };
  },
});

const invoiceIssued = def({
  key: "factura-emitida",
  name: "Factura emitida (CFDI)",
  description: "Envía al cliente el PDF y el XML timbrados.",
  phase: 5,
  audience: "Cliente",
  schema: z.object({
    sender,
    customerName: person,
    customerRfc: rfc,
    serieFolio: z.string().min(1),
    uuid: z.string().uuid(),
    total: money,
    issuedAt: z.coerce.date(),
    paymentMethod: z.enum(["PUE", "PPD"]),
    dueDate: z.coerce.date().optional(),
    testMode: z.boolean().default(true),
  }),
  sample: {
    sender: { name: "Ferretería El Clavo", rfc: "FEC190312AB1" },
    customerName: "Constructora Robles",
    customerRfc: "CRO150820KL3",
    serieFolio: "A-1088",
    uuid: "6f1d2c3b-4a5e-4f60-9a7b-8c9d0e1f2a3b",
    total: 23780.4,
    issuedAt: new Date("2026-12-13T17:05:00Z"),
    paymentMethod: "PPD",
    dueDate: new Date("2027-01-12T00:00:00Z"),
    testMode: true,
  },
  build: (d) => ({
    subject: `Factura ${d.serieFolio} de ${d.sender.name}`,
    ...renderLayout({
      sender: d.sender,
      preheader: `Total ${formatMoney(d.total)}. Adjuntamos PDF y XML.`,
      heading: `Factura ${d.serieFolio}`,
      blocks: [
        ...(d.testMode
          ? [
              {
                kind: "note" as const,
                tone: "warning" as const,
                text: "Factura de PRUEBA timbrada en el ambiente de pruebas del PAC. No tiene validez fiscal.",
              },
            ]
          : []),
        { kind: "p", text: `Hola, ${d.customerName}. Adjuntamos tu factura electrónica en PDF y XML.` },
        {
          kind: "details",
          rows: [
            ["Serie y folio", d.serieFolio],
            ["Folio fiscal (UUID)", d.uuid],
            ["RFC receptor", d.customerRfc],
            ["Fecha de emisión", formatDateTime(d.issuedAt)],
            [
              "Método de pago",
              d.paymentMethod === "PUE"
                ? "PUE · Pago en una sola exhibición"
                : "PPD · Pago en parcialidades o diferido",
            ],
            ...(d.dueDate ? ([["Vence", formatDate(d.dueDate)]] as [string, string][]) : []),
            ["Total", formatMoney(d.total)],
          ],
        },
        ...(d.paymentMethod === "PPD"
          ? [
              {
                kind: "p" as const,
                text: "Al recibir tu pago te enviaremos el complemento de pago correspondiente.",
              },
            ]
          : []),
      ],
      reason: `Recibes este correo porque ${d.sender.name} emitió una factura a tu nombre.`,
    }),
  }),
});

const CANCEL_REASONS = {
  "01": "Comprobante emitido con errores, con relación",
  "02": "Comprobante emitido con errores, sin relación",
  "03": "No se llevó a cabo la operación",
  "04": "Operación nominativa relacionada en una factura global",
} as const;

const invoiceCancelled = def({
  key: "factura-cancelada",
  name: "Factura cancelada",
  description: "Avisa al cliente que una factura se canceló ante el SAT y por qué.",
  phase: 5,
  audience: "Cliente",
  schema: z.object({
    sender,
    customerName: person,
    serieFolio: z.string().min(1),
    uuid: z.string().uuid(),
    reason: z.enum(["01", "02", "03", "04"]),
    replacementSerieFolio: z.string().optional(),
    cancelledAt: z.coerce.date(),
  }),
  sample: {
    sender: { name: "Ferretería El Clavo", rfc: "FEC190312AB1" },
    customerName: "Constructora Robles",
    serieFolio: "A-1088",
    uuid: "6f1d2c3b-4a5e-4f60-9a7b-8c9d0e1f2a3b",
    reason: "01",
    replacementSerieFolio: "A-1090",
    cancelledAt: new Date("2026-12-14T16:00:00Z"),
  },
  build: (d) => ({
    subject: `Factura ${d.serieFolio} cancelada · ${d.sender.name}`,
    ...renderLayout({
      sender: d.sender,
      preheader: `Motivo: ${CANCEL_REASONS[d.reason]}.`,
      heading: `Cancelamos la factura ${d.serieFolio}`,
      blocks: [
        {
          kind: "p",
          text: `Hola, ${d.customerName}. Te informamos que la siguiente factura fue cancelada ante el SAT.`,
        },
        {
          kind: "details",
          rows: [
            ["Serie y folio", d.serieFolio],
            ["Folio fiscal (UUID)", d.uuid],
            ["Motivo SAT", `${d.reason} · ${CANCEL_REASONS[d.reason]}`],
            ["Fecha de cancelación", formatDateTime(d.cancelledAt)],
            ...(d.replacementSerieFolio
              ? ([["Factura que la sustituye", d.replacementSerieFolio]] as [string, string][])
              : []),
          ],
        },
        ...(d.replacementSerieFolio
          ? [
              {
                kind: "p" as const,
                text: `En un correo aparte recibirás la factura ${d.replacementSerieFolio}.`,
              },
            ]
          : []),
      ],
      reason: `Recibes este correo porque ${d.sender.name} canceló una factura emitida a tu nombre.`,
    }),
  }),
});

const paymentComplement = def({
  key: "complemento-de-pago",
  name: "Complemento de pago (REP)",
  description: "Envía el recibo electrónico de pago por facturas PPD.",
  phase: 5,
  audience: "Cliente",
  schema: z.object({
    sender,
    customerName: person,
    serieFolio: z.string().min(1),
    uuid: z.string().uuid(),
    amount: money,
    paidAt: z.coerce.date(),
    applied: z.array(z.object({ serieFolio: z.string().min(1), amount: money, remaining: money })).min(1),
  }),
  sample: {
    sender: { name: "Ferretería El Clavo", rfc: "FEC190312AB1" },
    customerName: "Constructora Robles",
    serieFolio: "P-0211",
    uuid: "0b5c7e9a-1d2f-4a3b-8c4d-5e6f7a8b9c0d",
    amount: 17720.75,
    paidAt: new Date("2026-12-12T15:00:00Z"),
    applied: [
      { serieFolio: "A-1043", amount: 12400, remaining: 0 },
      { serieFolio: "A-1067", amount: 5320.75, remaining: 0 },
    ],
  },
  build: (d) => ({
    subject: `Complemento de pago ${d.serieFolio} de ${d.sender.name}`,
    ...renderLayout({
      sender: d.sender,
      preheader: `Pago por ${formatMoney(d.amount)} aplicado a ${d.applied.length} factura(s).`,
      heading: "Recibimos tu pago",
      blocks: [
        {
          kind: "p",
          text: `Hola, ${d.customerName}. Gracias por tu pago. Adjuntamos el complemento de pago en PDF y XML.`,
        },
        {
          kind: "details",
          rows: [
            ["Serie y folio", d.serieFolio],
            ["Folio fiscal (UUID)", d.uuid],
            ["Fecha de pago", formatDateTime(d.paidAt)],
            ["Monto", formatMoney(d.amount)],
          ],
        },
        {
          kind: "table",
          head: ["Factura", "Pagado", "Saldo restante"],
          rows: d.applied.map((a) => [a.serieFolio, formatMoney(a.amount), formatMoney(a.remaining)]),
          alignRight: [1, 2],
        },
      ],
      reason: `Recibes este correo porque ${d.sender.name} registró un pago tuyo.`,
    }),
  }),
});

export const EMAIL_TEMPLATES = [
  signupWelcome,
  confirmEmail,
  userInvitation,
  passwordReset,
  passwordChanged,
  accountLocked,
  userLimitReached,
  purchaseOrderSent,
  quoteSent,
  paymentReminder,
  invoiceIssued,
  invoiceCancelled,
  paymentComplement,
] as const;

export type EmailTemplateKey = (typeof EMAIL_TEMPLATES)[number]["key"];

export function findTemplate(key: string) {
  return EMAIL_TEMPLATES.find((t) => t.key === key);
}

/** Valida los datos y genera asunto, HTML y texto plano. Lanza ZodError si faltan datos. */
export function renderEmail(key: string, data: unknown): { subject: string; html: string; text: string } {
  const t = findTemplate(key);
  if (!t) throw new Error(`Plantilla de correo desconocida: ${key}`);
  const parsed = t.schema.parse(data);
  return (t.build as (d: unknown) => { subject: string; html: string; text: string })(parsed);
}

export function renderSample(key: string) {
  const t = findTemplate(key);
  if (!t) throw new Error(`Plantilla de correo desconocida: ${key}`);
  return renderEmail(key, t.sample);
}
