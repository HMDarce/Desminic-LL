import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

export async function listForms(req,res){
  const forms = await prisma.form.findMany({ include: { area:true, fields:true } });
  res.json(forms);
}

export async function createForm(req,res){
  const { name, areaId, fields } = req.body;
  if(!name || !areaId) return res.status(400).json({ error: 'Nombre y área requeridos' });
  try{
    const form = await prisma.form.create({
      data: {
        name,
        areaId,
        fields: { create: fields }
      },
      include: { fields: true }
    });
    res.json(form);
  }catch(err){
    res.status(500).json({ error: 'Error creando formulario' });
  }
}

export async function submitForm(req,res){
  const { formId, values } = req.body;
  const userId = req.user.userId;
  if(!formId || !values) return res.status(400).json({ error: 'formId y valores requeridos' });
  try{
    const submission = await prisma.formSubmission.create({
      data:{
        formId,
        userId,
        status:'submitted',
        values: { create: values }
      },
      include:{ values:true }
    });
    res.json(submission);
  }catch(err){
    res.status(500).json({ error: 'Error enviando formulario' });
  }
}
