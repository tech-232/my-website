import { Request, Response } from 'express';
import { Service, ServiceCategory } from '../models/Service';

export const getAllServices = async (req: Request, res: Response) => {
  try {
    const { categoryId } = req.query;

    const where = categoryId ? { categoryId, isActive: true } : { isActive: true };
    const services = await Service.findAll({
      where,
      include: [{ model: ServiceCategory, as: 'category' }],
    });

    res.json({ services });
  } catch (error) {
    console.error('Error fetching services:', error);
    res.status(500).json({ error: 'Failed to fetch services' });
  }
};

export const getServiceById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const service = await Service.findByPk(id, {
      include: [{ model: ServiceCategory, as: 'category' }],
    });

    if (!service) {
      return res.status(404).json({ error: 'Service not found' });
    }

    res.json({ service });
  } catch (error) {
    console.error('Error fetching service:', error);
    res.status(500).json({ error: 'Failed to fetch service' });
  }
};

export const getCategories = async (req: Request, res: Response) => {
  try {
    const categories = await ServiceCategory.findAll();
    res.json({ categories });
  } catch (error) {
    console.error('Error fetching categories:', error);
    res.status(500).json({ error: 'Failed to fetch categories' });
  }
};

export const createService = async (req: Request, res: Response) => {
  try {
    const { categoryId, name, description, price, basePrice, serviceType, deliveryTime } =
      req.body;

    // Check if category exists
    const category = await ServiceCategory.findByPk(categoryId);
    if (!category) {
      return res.status(404).json({ error: 'Category not found' });
    }

    const service = await Service.create({
      categoryId,
      name,
      description,
      price,
      basePrice,
      serviceType,
      deliveryTime,
    });

    res.status(201).json({ service });
  } catch (error) {
    console.error('Error creating service:', error);
    res.status(500).json({ error: 'Failed to create service' });
  }
};
