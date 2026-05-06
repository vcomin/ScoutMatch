export interface Match {
  id: number;

  league: {
    name: string;
    country: string;
    logo: string;
  };

  teams: {
    home: {
      name: string;
      logo: string;
    };

    away: {
      name: string;
      logo: string;
    };
  };

  goals: {
    home: number | null;
    away: number | null;
  };

  status: {
    elapsed: number | null;
    short: string;
    long: string;
  };
}