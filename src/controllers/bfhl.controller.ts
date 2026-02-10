import { Request, Response, NextFunction } from "express";
import { BFHLRequest } from "../types/bfhl.types";

import { generateFibonacci } from "../services/fibonacci.service";
import { filterPrimes } from "../services/prime.service";
import { lcmArray, hcfArray } from "../services/math.service";
import { askAI } from "../services/ai.service";


export const handleBFHL = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const body = req.body as BFHLRequest;
    const keys = Object.keys(body);

    if (keys.length !== 1) {
      return res.status(400).json({
        is_success: false,
        message: "Exactly one key required"
      });
    }

    const key = keys[0];
    let data: any;

    switch (key) {
      case "fibonacci":
        data = generateFibonacci((body as any).fibonacci);
        break;

      case "prime":
        data = filterPrimes((body as any).prime);
        break;

      case "lcm":
        data = lcmArray((body as any).lcm);
        break;

      case "hcf":
        data = hcfArray((body as any).hcf);
        break;

      case "AI":
        data = await askAI((body as any).AI);
        break;

      default:
        return res.status(400).json({
          is_success: false,
          message: "Invalid key"
        });
    }

    res.status(200).json({
      is_success: true,
      official_email: process.env.OFFICIAL_EMAIL,
      data
    });
  } catch (err) {
    next(err);
  }
};
