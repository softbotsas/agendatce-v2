const { Schema, model } = require('mongoose');

const TaskDefinitionSchema = new Schema({
  title: { 
    type: String, 
    required: true, 
    trim: true 
  },
  description: { 
    type: String, 
    trim: true 
  },
  periodicity: { 
    type: String, 
    required: true,
    enum: ['daily', 'weekly', 'monthly', 'monThu', 'biweekly'],
    default: 'daily'
  },
  mode: { 
    type: String, 
    required: true,
    enum: ['binary', 'counter'],
    default: 'binary'
  },
  target_per_period: { 
    type: Number, 
    default: 1 
  },
  sla_time: { 
    type: String, 
    trim: true // Formato HH:MM
  },
  requires_evidence: { 
    type: Boolean, 
    default: false 
  },
  tags: [{ 
    type: Schema.Types.ObjectId,
    ref: 'Tag'
  }],
  active: { 
    type: Boolean, 
    default: true 
  },
  created_by: {
    type: Schema.Types.ObjectId,
    ref: 'agenda.User',
    required: true
  },
  // Nuevos campos para frecuencia y días específicos
  frequency: {
    type: Number,
    default: 1
  },
  specific_days: [{
    type: Number
  }],
  // Campos para asignación específica (solo a empleados específicos)
  assigned_users: [{
    type: Schema.Types.ObjectId,
    ref: 'agenda.User'
  }],
  // Tipo de asignación: 'user' = usuarios específicos, 'department' = departamento completo
  assignment_type: {
    type: String,
    enum: ['specific', 'user', 'department'],
    default: null
  },
  // Departamento asignado (cuando assignment_type = 'department')
  assigned_department: {
    type: Schema.Types.ObjectId,
    ref: 'Department',
    default: null
  },
  // Compatibilidad con sistema antiguo
  specific_user: {
    type: Schema.Types.ObjectId,
    ref: 'agenda.User',
    default: null
  },
  department: {
    type: String,
    default: null
  },
  department_scope: {
    type: String,
    enum: ['department', 'global'],
    default: 'department'
  },
  // Campos para tareas temporales
  task_type: {
    type: String,
    enum: ['regular', 'temporary'],
    default: 'regular'
  },
  priority: {
    type: String,
    enum: ['normal', 'high', 'urgent'],
    default: 'normal'
  },
  temporary_config: {
    type: {
      type: String,
      enum: ['single', 'range', 'recurring']
    },
    single_date: String,
    start_date: String,
    end_date: String,
    specific_days: [Number],
    time_limit: String
  }
}, {
  timestamps: true
});

// Índices para optimizar consultas
TaskDefinitionSchema.index({ active: 1, periodicity: 1 });
TaskDefinitionSchema.index({ tags: 1 });

module.exports = model('TaskDefinition', TaskDefinitionSchema);
